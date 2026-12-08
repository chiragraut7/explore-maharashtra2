// Pure content adapter shared by the article, navigation, metadata and audit tests.
// Missing information stays missing; this layer never invents travel facts.
export type DataRecord = Record<string, unknown>;
export interface GuideCard { title: string; paragraphs: string[]; details: string[]; }
export interface GuideSection {
  id: string;
  title: string;
  paragraphs: string[];
  cards: GuideCard[];
  facts: { label: string; value: string }[];
}
export interface GuideSource { title: string; url: string; }
export interface Guide {
  title: string;
  subtitle: string;
  slug: string;
  category: string;
  image: string;
  authorId?: string;
  publishedAt?: string;
  updatedAt?: string;
  research?: { checkedAt?: string; method: string; limitations: string; reviewedBy?: string; reviewedOn?: string };
  visitedOn?: string;
  // Thin guide awaiting real expansion: visible to readers, kept out of search indexes and the sitemap.
  needsExpansion?: boolean;
  sections: GuideSection[];
  sources: GuideSource[];
  coordinates?: { lat: number; lng: number };
}

export const CATEGORY_LABELS: Record<string, string> = {
  forts: 'Forts', beaches: 'Beaches', hills: 'Hill stations', nature: 'Nature & wildlife',
  religious: 'Pilgrimage & sacred places', culture: 'Culture & traditions',
};

export function record(value: unknown): DataRecord {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as DataRecord : {};
}

export function cleanText(value: unknown): string {
  if (typeof value !== 'string') return '';
  const text = value.trim();
  return /^(?:n\/?a|none|null|undefined|tbd|coming soon|no (?:data|information)(?: available)?|not available|-+)\.?$/i.test(text) ? '' : text;
}

export function paragraphs(value: unknown): string[] {
  const values = Array.isArray(value) ? value : [value];
  return [...new Set(values.map(cleanText).filter(Boolean))];
}

export function validDate(value: unknown): string | undefined {
  const text = cleanText(value);
  if (!/^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(text)) return undefined;
  const calendarDay = new Date(`${text.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(calendarDay.getTime()) || calendarDay.toISOString().slice(0, 10) !== text.slice(0, 10)) return undefined;
  return Number.isNaN(Date.parse(text)) ? undefined : text;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// First-hand notes need a real visit month (YYYY-MM or YYYY-MM-DD); undated claims are dropped.
export function visitDate(value: unknown): string | undefined {
  const text = cleanText(value);
  const match = /^(\d{4})-(\d{2})(?:-\d{2})?$/.exec(text);
  if (!match || Number(match[2]) < 1 || Number(match[2]) > 12) return undefined;
  if (text.length > 7 && !validDate(text)) return undefined;
  return text;
}

export function formatVisitDate(value: string): string {
  return `${MONTHS[Number(value.slice(5, 7)) - 1]} ${value.slice(0, 4)}`;
}

function fieldNotesSection(value: unknown): GuideSection | undefined {
  const notes = record(value);
  const visitedOn = visitDate(notes.visitedOn);
  if (!visitedOn) return undefined;
  const section: GuideSection = {
    id: 'field-notes', title: 'From our visit',
    paragraphs: paragraphs(notes.summary),
    cards: [
      { title: 'What we noticed', paragraphs: [], details: paragraphs(notes.observations) },
      { title: 'What we would do differently', paragraphs: [], details: paragraphs(notes.tips) },
      { title: 'What it cost us', paragraphs: [], details: paragraphs(notes.costs) },
    ].filter(card => card.details.length),
    facts: [],
  };
  if (!hasSectionContent(section)) return undefined;
  section.paragraphs.unshift(`Visited ${formatVisitDate(visitedOn)}.`);
  return section;
}

export function safeUrl(value: unknown): string {
  const text = cleanText(value);
  if (/^\/(?!\/)/.test(text)) return text;
  try { const url = new URL(text); return ['https:', 'http:'].includes(url.protocol) ? url.href : ''; }
  catch { return ''; }
}

function cards(value: unknown): GuideCard[] {
  if (!Array.isArray(value)) return [];
  return value.map(item => {
    if (typeof item === 'string') return { title: '', paragraphs: paragraphs(item), details: [] };
    const entry = record(item);
    return {
      title: cleanText(entry.title),
      paragraphs: paragraphs(entry.description),
      details: [...new Set([...paragraphs(entry.details), ...paragraphs(entry.info), ...paragraphs(entry.text)])],
    };
  }).filter(item => item.paragraphs.length || item.details.length);
}

export function buildSection(id: string, title: string, value: unknown): GuideSection {
  const data = record(value);
  return {
    id, title,
    paragraphs: typeof value === 'string' ? paragraphs(value) : [
      ...paragraphs(data.intro), ...paragraphs(data.description), ...paragraphs(data.conclusion),
    ],
    cards: cards(Array.isArray(value) ? value : data.items),
    facts: (Array.isArray(data.details) ? data.details : []).map(item => {
      const fact = record(item);
      return { label: cleanText(fact.label), value: cleanText(fact.value) };
    }).filter(fact => fact.label && fact.value),
  };
}

export function hasSectionContent(section: GuideSection): boolean {
  return Boolean(section.paragraphs.length || section.cards.length || section.facts.length);
}

export function buildGuide(raw: unknown, category: string): Guide {
  const data = record(raw);
  const geography = record(data.geography);
  const climate = record(geography.climate);
  const transport = Array.isArray(data.howToReach) ? data.howToReach : [];
  const timing = transport.filter(item => /best time|season|when to visit/i.test(cleanText(record(item).title)));
  const routes = transport.filter(item => !timing.includes(item));
  const overview = record(data.overview);
  const overviewLines = paragraphs(typeof data.overview === 'object' && !Array.isArray(data.overview) ? overview.description : data.overview);
  const fieldNotes = fieldNotesSection(data.fieldNotes);
  const sections: GuideSection[] = [
    { ...buildSection('overview', 'Overview', undefined), paragraphs: overviewLines },
    ...(fieldNotes ? [fieldNotes] : []),
    buildSection('history', 'History & heritage', data.history),
    buildSection('highlights', category === 'culture' ? 'Why it matters' : 'Highlights', data.highlights),
    buildSection('context', 'Cultural context', data.culturalContext),
    buildSection('geography', category === 'culture' ? 'Regions & traditions' : 'Location & landscape', geography),
    buildSection('best-time', category === 'culture' ? 'Festival timing & season' : 'Best Time to Visit', data.bestTimeToVisit ?? {
      description: climate.description,
      items: [...(Array.isArray(climate.seasons) ? climate.seasons : []), ...timing],
    }),
    buildSection('activities', category === 'culture' ? 'Customs & experiences' : 'Things to do', data.activities),
    buildSection('attractions', category === 'culture' ? 'Places associated with this tradition' : 'Places to explore', data.attractions),
    // Only coastal guides consume the legacy marine field. Other categories use explicit, relevant data.
    buildSection('ecology', category === 'beaches' ? 'Coastal ecology' : 'Local ecology', category === 'beaches' ? data.marineLife : data.ecology),
    buildSection('practical-tips', 'Practical Travel Tips', data.practicalTips ?? data.bookingTips),
    buildSection('reach', 'Local Transit & Routes', data.localTransit ?? routes),
    buildSection('budget', 'Estimated Budget/Entry Fees', data.estimatedBudget ?? data.entryFees),
  ].filter(hasSectionContent);

  const coordinates = record(data.coordinates);
  const lat = coordinates.lat;
  const lng = coordinates.lng;
  const research = record(data.research);
  const sources = (Array.isArray(data.sources) ? data.sources : []).map(item => {
    const source = record(item);
    return { title: cleanText(source.title), url: safeUrl(source.url) };
  }).filter(source => source.title && source.url);
  return {
    title: cleanText(data.title), subtitle: cleanText(data.subtitle), slug: cleanText(data.urlId) || cleanText(data.id), category,
    image: safeUrl(data.bannerImage), authorId: cleanText(data.authorId) || undefined,
    publishedAt: validDate(data.publishedAt), updatedAt: validDate(data.updatedAt),
    ...(data.needsExpansion === true ? { needsExpansion: true } : {}),
    ...(fieldNotes ? { visitedOn: visitDate(record(data.fieldNotes).visitedOn) } : {}),
    ...(cleanText(research.method) ? { research: {
      checkedAt: validDate(research.checkedAt), method: cleanText(research.method), limitations: cleanText(research.limitations),
      // A review counts only with both a named reviewer and a real date.
      ...(cleanText(research.reviewedBy) && validDate(research.reviewedOn) ? { reviewedBy: cleanText(research.reviewedBy), reviewedOn: validDate(research.reviewedOn) } : {}),
    } } : {}),
    sections, sources,
    ...(typeof lat === 'number' && Number.isFinite(lat) && Math.abs(lat) <= 90 && typeof lng === 'number' && Number.isFinite(lng) && Math.abs(lng) <= 180
      ? { coordinates: { lat, lng } } : {}),
  };
}
