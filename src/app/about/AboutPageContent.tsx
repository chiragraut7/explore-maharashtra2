import Link from 'next/link';
import Image from 'next/image';
import { AUTHORS } from '@/lib/authors';
import { safeUrl } from '@/lib/guideContent';
import { EDITORIAL_DISCLOSURE } from '@/lib/editorial';

export default function AboutPageContent() {
  return <article className="about-journal container">
    <header className="about-introduction">
      <div className="about-introduction-copy"><p className="site-eyebrow">About Explore Maharashtra</p><h1>A little curiosity.<br /><em>A world to explore.</em></h1><p className="about-lead">Maharashtra, with the planning details in view.</p><p>A regional travel reference covering hill forts, Western Ghats walks, Konkan coastal trips, pilgrimage places and cultural traditions.</p><a href="#publisher" className="discovery-text-link">Get to know the guide <span aria-hidden="true">↓</span></a></div>
      <figure className="about-introduction-image"><Image src="/assets/images/hillsHomeImg.jpg" alt="Lush green hills of Maharashtra’s Sahyadri range" fill priority sizes="(max-width: 767px) 100vw, 50vw" /><figcaption><span>The place behind the stories</span><strong>Maharashtra, India</strong></figcaption></figure>
    </header>
    <nav className="about-explore-links" aria-label="Explore Maharashtra by landscape"><span>Many ways to discover</span><Link href="/forts"><i className="fas fa-chess-rook" aria-hidden="true" />Historic forts <span aria-hidden="true">↗</span></Link><Link href="/hills"><i className="fas fa-mountain-sun" aria-hidden="true" />The Sahyadris <span aria-hidden="true">↗</span></Link><Link href="/beaches"><i className="fas fa-umbrella-beach" aria-hidden="true" />The Konkan coast <span aria-hidden="true">↗</span></Link></nav>
    <div className="about-mission">
    <section id="publisher" aria-labelledby="about-publisher"><h2 id="about-publisher">What this website is for</h2>
      <p>Explore Maharashtra brings places and practical questions into one guide: where a journey begins, how the last leg works, what a budget includes and which conditions need checking before departure. You can browse by interest, compare destinations on the map and save places in your browser.</p>
      <p>Our coverage spans the forts around Pune, the hill country of the Sahyadris, the coast of the Konkan and Maharashtra's religious and cultural heritage. Coverage does not imply personal experience of every destination. A researched route and a walk completed on the ground are different kinds of evidence, and our guides should make that difference clear.</p>
    </section>
    <aside className="about-transparency" aria-labelledby="about-transparency-title"><i className="fas fa-book-open" aria-hidden="true" /><p className="site-eyebrow">Behind the guide</p><h2 id="about-transparency-title">A clear view of our content.</h2><p>{EDITORIAL_DISCLOSURE}</p><Link href="/editorial-policy" className="discovery-text-link">Our editorial standards <span aria-hidden="true">↗</span></Link></aside>
    </div>
    <div className="about-details-grid">
    <section><span className="about-section-number" aria-hidden="true">01 / Using the guide</span><h2>How to read our guides</h2>
      <p>Our source-reviewed guides include <Link href="/forts/sinhagad-fort">Sinhagad</Link>, <Link href="/beaches/harihareshwar-beach">Harihareshwar</Link>, <Link href="/forts/raigad-fort">Raigad</Link>, <Link href="/forts/pratapgad-fort">Pratapgad</Link>, <Link href="/hills/mahabaleshwar">Mahabaleshwar</Link>, <Link href="/hills/matheran">Matheran</Link> and <Link href="/beaches/alibaug-beach">Alibaug</Link>. Each links to its references and explains the limits of the research. They distinguish source-based facts from suggested itineraries and budgeting advice. A planning allowance is not a ticket price or a restaurant quote.</p>
      <p>Fees, bus departures, access restrictions and sea conditions can change independently of an article update. Check the relevant operator or public authority for your travel date. A reference link does not mean that the organisation endorses this website.</p>
      <p>We are an independent informational website, not MTDC, MSRTC, the Forest Department or a booking service. Our <Link href="/editorial-policy">Editorial &amp; Fact-Checking Policy</Link> describes the evidence required before information can be labelled verified.</p>
    </section>
    <section><span className="about-section-number" aria-hidden="true">02 / The people behind it</span><h2>Publisher and contributors</h2>
      {AUTHORS.length > 0 ? <>
        <p>Explore Maharashtra is written and edited by {AUTHORS.map((author, index) => <span key={author.id}>{index > 0 && (index === AUTHORS.length - 1 ? ' and ' : ', ')}<a href={`#author-${author.id}`}>{author.name}</a></span>)}. Guides with a <strong>From our visit</strong> section include notes from a dated trip. Other guides are research summaries; where a guide was checked against published sources, they are listed on the page.</p>
        <p>Every contributor profile below identifies a real person and their role. We do not use invented names, qualifications or travel histories to support a guide.</p>
      </> : <>
        <p>Explore Maharashtra is the website's publishing identity. We have not published a founder biography or claimed a lead traveller's field experience because no verifiable personal profile has been supplied. The current content must not be read as a named expert's firsthand account.</p>
        <p>Future contributor profiles should identify the person, their role, the places and dates relevant to their experience, and public links they have approved. We do not use invented names, qualifications or travel histories to support a guide.</p>
      </>}
    </section>
    </div>
    {AUTHORS.map(author => <section id={`author-${author.id}`} key={author.id}><h2>{author.name}</h2>{author.role && <p>{author.role}</p>}<p>{author.biography}</p>{author.travelExperience && <p>{author.travelExperience}</p>}{author.socialLinks?.some(link => /^https?:/.test(safeUrl(link.url))) && <ul>{author.socialLinks.filter(link => /^https?:/.test(safeUrl(link.url))).map(link => <li key={link.url}><a href={safeUrl(link.url)} rel="me">{link.label}</a></li>)}</ul>}</section>)}
    <section className="about-contribute"><div><p className="site-eyebrow">Better, together</p><h2>Help improve a guide</h2><p>A useful correction is specific: the page address, the statement that needs changing, and a dated source or observation. For a fare or fee, include what was charged and what it covered. For a route, include the operator and travel date. Remove personal information from tickets or receipts before sharing them.</p></div><Link className="discovery-button" href="/contact">Send a correction <span aria-hidden="true">↗</span></Link></section>
  </article>;
}
