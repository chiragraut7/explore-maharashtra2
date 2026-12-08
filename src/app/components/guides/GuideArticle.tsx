import Image from 'next/image';
import Link from 'next/link';
import type { Guide, GuideSection } from '@/lib/guideContent';
import { CATEGORY_LABELS, formatVisitDate } from '@/lib/guideContent';
import { getAuthor } from '@/lib/authors';
import { nearestCities, roundKm } from '@/lib/distance';
import GuideNavigation from './GuideNavigation';
import SaveDestination from './SaveDestination';
import GuideText from './GuideText';

export function SectionContent({ section, chapter }: { section: GuideSection; chapter?: number }) {
  return <section id={section.id} className="guide-section" aria-labelledby={`${section.id}-heading`}>
    {chapter !== undefined && <span className="festival-chapter" aria-hidden="true">{String(chapter).padStart(2, '0')} / Explore the guide</span>}
    <h2 id={`${section.id}-heading`}><GuideText text={section.title} /></h2>
    {section.paragraphs.map((text, index) => <p key={index}><GuideText text={text} /></p>)}
    {section.facts.length > 0 && <dl className="guide-facts">{section.facts.map((fact, index) => <div key={index}>
      <dt><GuideText text={fact.label} /></dt>{' '}<dd><GuideText text={fact.value} /></dd>
    </div>)}</dl>}
    {section.cards.length > 0 && <div className="guide-cards">{section.cards.map((card, index) => <div className="guide-content-card" key={index}>
      {card.title && <h3><GuideText text={card.title} /></h3>}
      {card.paragraphs.map((text, i) => <p key={i}><GuideText text={text} /></p>)}
      {card.details.length > 0 && <ul>{card.details.map((text, i) => <li key={i}><GuideText text={text} /></li>)}</ul>}
    </div>)}</div>}
  </section>;
}

export default function GuideArticle({ guide }: { guide: Guide }) {
  const author = getAuthor(guide.authorId);
  const reviewer = getAuthor(guide.research?.reviewedBy);
  const isFeatureGuide = ['culture', 'beaches', 'hills', 'forts', 'nature', 'religious'].includes(guide.category);
  const isCulture = guide.category === 'culture';
  const quickFacts = isFeatureGuide ? guide.sections.find(section => section.id === 'geography')?.facts.slice(0, 3) || [] : [];
  const sections = guide.sections.map(({ id, title }) => ({ id, title }));
  if (guide.sources.length) sections.push({ id: 'sources', title: 'Sources & further reading' });
  return <article className={`guide-page${isFeatureGuide ? ' festival-feature' : ''}`}>
    <header className="guide-hero">
      {guide.image && <Image src={guide.image} alt="" fill priority sizes="100vw" className="guide-hero-image" />}
      <div className="guide-hero-shade" />
      <div className="container guide-hero-content">
        <p className="guide-kicker"><GuideText text={CATEGORY_LABELS[guide.category] || guide.category} /></p>
        <h1><GuideText text={guide.title} /></h1>
        {guide.subtitle && <p className="guide-subtitle"><GuideText text={guide.subtitle} /></p>}
        <div className="guide-hero-actions">
          <SaveDestination category={guide.category} slug={guide.slug} />
          {isFeatureGuide && <a className="festival-hero-link" href="#overview"><span>{isCulture ? 'Discover the tradition' : 'Explore this destination'}</span><svg className="guide-action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M12 4v16m-6-6 6 6 6-6" /></svg></a>}
        </div>
      </div>
    </header>
    <div className="container">
      <nav className="guide-breadcrumbs" aria-label="Breadcrumb"><ol>
        <li><Link href="/">Home</Link><span aria-hidden="true"> / </span></li>{' '}
        <li><Link href={`/${guide.category}`}>{CATEGORY_LABELS[guide.category]}</Link><span aria-hidden="true"> / </span></li>{' '}
        <li aria-current="page">{guide.title}</li>
      </ol></nav>
      <div className="guide-byline">
        <p>{author ? <>By <Link rel="author" href={`/about#author-${author.id}`}>{author.name}</Link></> : <>Published by <Link href="/about#publisher">Explore Maharashtra</Link></>}</p>
        {guide.publishedAt && <p>Published <time dateTime={guide.publishedAt}>{guide.publishedAt.slice(0, 10)}</time></p>}
        {reviewer && guide.research?.reviewedOn && <p>Reviewed by <Link href={`/about#author-${reviewer.id}`}>{reviewer.name}</Link> on <time dateTime={guide.research.reviewedOn}>{guide.research.reviewedOn.slice(0, 10)}</time></p>}
        {guide.visitedOn && <p><a href="#field-notes">Visited {formatVisitDate(guide.visitedOn)}</a></p>}
        {guide.updatedAt && <p>Updated <time dateTime={guide.updatedAt}>{guide.updatedAt.slice(0, 10)}</time></p>}
      </div>
      {quickFacts.length > 0 && <dl className="festival-quick-facts" aria-label="Guide at a glance">{quickFacts.map(fact => <div key={fact.label}><i className={`fas ${(/altitude|elevation|height/i.test(fact.label) ? 'fa-mountain-sun' : /river|water|coast/i.test(fact.label) ? 'fa-water' : /time|season|date/i.test(fact.label) ? 'fa-calendar-days' : /location|region|district|hub/i.test(fact.label) ? 'fa-location-dot' : /access|visitor/i.test(fact.label) ? 'fa-people-group' : 'fa-circle-info')}`} aria-hidden="true" /><dt><GuideText text={fact.label} /></dt><dd><GuideText text={fact.value} /></dd></div>)}</dl>}
      {guide.research && <aside className="editorial-notice" aria-label="Research and verification status">
        <p><strong>How this guide was prepared</strong>{guide.research.checkedAt && <> · Source review <time dateTime={guide.research.checkedAt}>{guide.research.checkedAt.slice(0, 10)}</time></>}{reviewer && guide.research.reviewedOn && <> · Checked by {reviewer.name} <time dateTime={guide.research.reviewedOn}>{guide.research.reviewedOn.slice(0, 10)}</time></>}</p>
        <p>{guide.research.method}</p>{guide.research.limitations && <p>{guide.research.limitations}</p>}
        <p><Link href="/editorial-policy">Editorial &amp; Fact-Checking Policy</Link></p>
      </aside>}
      <div className="guide-layout">
        <aside><GuideNavigation sections={sections} /></aside>
        <div className="guide-reading-column">
          {guide.sections.map((section, index) => <SectionContent key={section.id} section={section} chapter={isFeatureGuide ? index + 1 : undefined} />)}
          {guide.coordinates && guide.category !== 'culture' && <p className="guide-distances"><strong>How far is it?</strong> In a straight line, about {nearestCities(guide.coordinates).map(({ city, km, direction }, index) => <span key={city.id}>{index > 0 && ' · '}<Link href={`/distances/${city.id}`}>{roundKm(km)} km {direction} of {city.name}</Link></span>)}. Roads are longer; see the <Link href="/distances">distance planner</Link>.</p>}
          {guide.coordinates && guide.category !== 'culture' && <p className="guide-map-link"><a className="site-button secondary" href={`https://www.google.com/maps/dir/?api=1&destination=${guide.coordinates.lat},${guide.coordinates.lng}`} target="_blank" rel="noopener noreferrer">Get directions on Google Maps <span className="visually-hidden">(opens in a new tab)</span></a></p>}
          {guide.sources.length > 0 && <section id="sources" className="guide-section" aria-labelledby="sources-heading"><h2 id="sources-heading">Sources &amp; further reading</h2><ul>{guide.sources.map(source => <li key={source.url}><a href={source.url}>{source.title}</a></li>)}</ul></section>}
          <footer className="guide-feedback"><h2>Suggest a correction</h2><p>Send the page link and supporting details to <Link href="/contact">Explore Maharashtra</Link>. Read <Link href="/about#publisher">about this website</Link>.</p></footer>
          {isFeatureGuide && <aside className="festival-next"><div><p className="site-eyebrow">Keep following your curiosity</p><h2>More places. More Maharashtra.</h2><p>{isCulture ? 'Explore the festivals, folk arts, and living traditions that shape the state.' : `Discover more ${CATEGORY_LABELS[guide.category].toLowerCase()} and find your next journey.`}</p></div><Link className="discovery-button" href={`/${guide.category}`}>Explore {isCulture ? 'culture' : guide.category === 'hills' ? 'hill stations' : guide.category === 'religious' ? 'sacred places' : guide.category} <span aria-hidden="true">↗</span></Link></aside>}
        </div>
      </div>
    </div>
  </article>;
}
