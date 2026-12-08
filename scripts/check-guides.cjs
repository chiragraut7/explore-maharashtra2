// Run: node scripts/check-guides.cjs
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const ts = require('typescript');

require.extensions['.ts'] = (module, filename) => {
  const source = fs.readFileSync(filename, 'utf8');
  module._compile(ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText, filename);
};
const { buildGuide, hasSectionContent } = require('../src/lib/guideContent.ts');
const { guideSchema } = require('../src/lib/guideSchema.ts');
const { AUTHORS } = require('../src/lib/authors.ts');
const categories = ['forts', 'beaches', 'hills', 'nature', 'religious', 'culture'];
let total = 0;
const gaps = { budgets: 0, namedAuthors: 0, sources: 0, needsExpansion: 0 };
for (const category of categories) {
  const directory = path.join('public/data', category);
  const slugs = new Set();
  for (const file of fs.readdirSync(directory).filter(file => file.endsWith('.json') && file !== 'index.json')) {
    const raw = JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'));
    for (const data of Array.isArray(raw) ? raw : [raw]) {
      const guide = buildGuide(data, category);
      assert.ok(guide.title && guide.slug, `${category}/${file}: missing title or slug`);
      assert.ok(!slugs.has(guide.slug), `Duplicate slug: ${category}/${guide.slug}`);
      slugs.add(guide.slug);
      assert.ok(guide.sections.every(hasSectionContent));
      assert.equal(new Set(guide.sections.map(section => section.id)).size, guide.sections.length);
      if (category !== 'beaches') assert.ok(!('marineLife' in data), `${guide.slug}: legacy marine field`);
      if (category === 'culture') assert.ok(!JSON.stringify(guide.sections).toLowerCase().includes('marine life'));
      if (guide.image.startsWith('/')) assert.ok(fs.existsSync('public' + guide.image), `${guide.slug}: missing hero`);
      const schema = guideSchema(guide)['@graph'];
      assert.equal(schema[0]['@type'], 'Article');
      assert.equal(schema[1].itemListElement[2].name, guide.title);
      assert.deepEqual(schema[0].articleSection, guide.sections.map(section => section.title));
      if (!guide.sections.some(section => section.id === 'budget')) gaps.budgets++;
      if (!guide.authorId) gaps.namedAuthors++;
      if (!guide.sources.length) gaps.sources++;
      if (guide.needsExpansion) gaps.needsExpansion++;
      total++;
    }
  }
}

const sparse = buildGuide({ title: 'Sparse', id: 'sparse', overview: [' ', 'N/A'], geography: {},
  bookingTips: [{ description: '' }, { title: 'Empty heading' }], activities: [null, {}, ''],
  marineLife: { intro: 'Irrelevant marine life' }, sources: [{ title: 'Unsafe', url: 'javascript:alert(1)' }],
}, 'culture');
assert.equal(sparse.sections.length, 0, 'Empty values must not create sections or TOC entries');
assert.equal(sparse.sources.length, 0);

const rich = buildGuide({ title: 'Test guide', urlId: 'test-guide', overview: ['Text'],
  bookingTips: [{ description: 'Bring water.' }],
  geography: { climate: { seasons: [{ text: 'A recorded season.' }] } },
  howToReach: [{ title: 'By rail', details: ['A recorded route.'] }, { title: 'Best Time to Visit', details: ['A recorded month.'] }],
  estimatedBudget: { items: [{ title: 'Entry', description: 'A researched price supplied by an editor.' }] },
  sources: [{ title: 'Reference', url: 'https://example.com/source' }],
  authorId: 'unknown', publishedAt: 'bad-date', coordinates: { lat: 0, lng: 0 },
}, 'forts');
assert.ok(rich.sections.some(section => section.id === 'budget'));
assert.ok(rich.sections.find(section => section.id === 'best-time').cards.some(card => card.details.includes('A recorded month.')));
assert.ok(!rich.sections.find(section => section.id === 'reach').cards.some(card => card.title === 'Best Time to Visit'));
assert.deepEqual(rich.coordinates, { lat: 0, lng: 0 });
assert.equal(guideSchema(rich)['@graph'][0].author, undefined, 'Unknown authors must not become fictional people');
assert.equal(guideSchema(rich)['@graph'][0].datePublished, undefined);
const attraction = guideSchema(rich)['@graph'].find(node => node['@type'] === 'TouristAttraction');
assert.equal(guideSchema(rich)['@graph'][0].about['@id'], attraction['@id']);
assert.equal(guideSchema(sparse)['@graph'].some(node => node['@type'] === 'TouristAttraction'), false);
AUTHORS.push({ id: 'test-contributor', name: 'Test contributor', biography: 'Test-only profile.' });
rich.authorId = 'test-contributor';
assert.equal(guideSchema(rich)['@graph'][0].author.url, 'https://www.goexploremaharashtra.in/about#author-test-contributor');
AUTHORS.pop();
for (const [category, file] of [['forts', '04'], ['beaches', '12']]) {
  const flagship = buildGuide(JSON.parse(fs.readFileSync(`public/data/${category}/${file}.json`, 'utf8')), category);
  assert.ok(flagship.research?.method.includes('ChatGPT'));
  assert.equal(flagship.research.checkedAt, '2026-10-01');
  assert.ok(flagship.sources.length > 0);
  assert.equal(flagship.publishedAt, undefined, 'Source review must not invent publication dates');
  assert.equal(flagship.updatedAt, undefined, 'Source review must not masquerade as a publication update');
  const article = guideSchema(flagship)['@graph'][0];
  assert.equal(article.author, undefined, 'AI-generated text must not receive an invented personal byline');
  for (const id of ['practical-tips', 'reach', 'best-time', 'budget']) assert.ok(flagship.sections.some(section => section.id === id));
}
const visited = buildGuide({ title: 'Visited', urlId: 'visited', overview: ['Text'],
  fieldNotes: { visitedOn: '2026-03', summary: 'Climbed from the base village.', observations: ['Steps were wet.', ''], tips: [], costs: ['Parking: Rs 50'] },
}, 'forts');
const notes = visited.sections.find(section => section.id === 'field-notes');
assert.equal(visited.sections[1].id, 'field-notes', 'Field notes follow the overview');
assert.equal(visited.visitedOn, '2026-03');
assert.equal(notes.paragraphs[0], 'Visited March 2026.');
assert.deepEqual(notes.cards.map(card => card.title), ['What we noticed', 'What it cost us']);
for (const visitedOn of [undefined, '', 'last year', '2026-13', '2026-02-30']) {
  const undated = buildGuide({ title: 'Undated', urlId: 'undated', fieldNotes: { visitedOn, summary: 'A claim.' } }, 'forts');
  assert.ok(!undated.sections.some(section => section.id === 'field-notes'), `Undated field notes must not render (${visitedOn})`);
  assert.equal(undated.visitedOn, undefined);
}
assert.ok(!buildGuide({ title: 'Empty', urlId: 'empty', fieldNotes: { visitedOn: '2026-03' } }, 'forts').sections.some(section => section.id === 'field-notes'), 'A date alone is not a field report');
const reviewed = buildGuide({ title: 'R', urlId: 'r', research: { method: 'Drafted.', reviewedBy: 'chirag-raut', reviewedOn: '2026-12-08' } }, 'forts');
assert.equal(reviewed.research.reviewedOn, '2026-12-08');
for (const research of [{ method: 'Drafted.', reviewedBy: 'chirag-raut' }, { method: 'Drafted.', reviewedOn: '2026-12-08' }, { method: 'Drafted.', reviewedBy: 'chirag-raut', reviewedOn: 'soon' }])
  assert.equal(buildGuide({ title: 'R', urlId: 'r', research }, 'forts').research.reviewedBy, undefined, 'A review needs both reviewer and date');
assert.equal(buildGuide({ title: 'T', urlId: 't', needsExpansion: true }, 'forts').needsExpansion, true);
assert.equal(buildGuide({ title: 'T', urlId: 't', needsExpansion: 'yes' }, 'forts').needsExpansion, undefined, 'Only an explicit true hides a guide from search');
// Merged duplicates must not come back: one guide per place across categories.
const allSlugs = categories.flatMap(category => fs.readdirSync(path.join('public/data', category)).filter(file => file.endsWith('.json') && file !== 'index.json')
  .flatMap(file => [].concat(JSON.parse(fs.readFileSync(path.join('public/data', category, file), 'utf8'))).map(item => item.urlId || item.id)));
for (const slug of ['bhandardara', 'tamhini-ghat', 'kaas-plateau']) assert.equal(allSlugs.filter(item => item === slug).length, 1, `${slug} must exist in one category only`);
const nag = buildGuide(JSON.parse(fs.readFileSync('public/data/culture/10.json', 'utf8')), 'culture');
assert.ok(nag.sections.some(section => section.id === 'context'));
assert.ok(!JSON.stringify(nag.sections).includes('marine'));
console.log(JSON.stringify({ guidesValidated: total, editorialGaps: gaps, regressions: 'passed' }, null, 2));

// Distance planner maths.
{
  const { distanceKm, direction, roundKm, bandFor, nearestCities, getCity } = require('../src/lib/distance.ts');
  const pune = getCity('pune'), mumbai = getCity('mumbai');
  const km = distanceKm(pune, mumbai);
  assert.ok(km > 110 && km < 130, `Pune–Mumbai straight line should be ~120 km, got ${km}`);
  assert.equal(direction(pune, getCity('kolhapur')), 'south');
  assert.equal(direction(pune, getCity('nagpur')), 'north-east');
  assert.equal(roundKm(2), 5); assert.equal(roundKm(47), 45); assert.equal(roundKm(123), 120);
  assert.equal(bandFor(59.9).id, 'under-60'); assert.equal(bandFor(60).id, '60-120'); assert.equal(bandFor(900).id, 'over-350');
  assert.equal(nearestCities({ lat: 18.36, lng: 73.76 })[0].city.id, 'pune', 'Sinhagad area is nearest Pune');
  // Every mapped guide must sit inside Maharashtra's bounding box, catching wildly misplaced pins.
  for (const category of categories) for (const file of fs.readdirSync(path.join('public/data', category)).filter(file => file.endsWith('.json') && file !== 'index.json')) {
    for (const item of [].concat(JSON.parse(fs.readFileSync(path.join('public/data', category, file), 'utf8')))) {
      const c = item.coordinates;
      if (!c || typeof c.lat !== 'number') continue;
      assert.ok(c.lat > 15.6 && c.lat < 22.1 && c.lng > 72.6 && c.lng < 80.9, `${category}/${file}: pin outside Maharashtra`);
    }
  }
  console.log('distance checks: passed');
}
