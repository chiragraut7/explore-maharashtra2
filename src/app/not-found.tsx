import Link from 'next/link';

export default function NotFound() {
  return <section className="utility-page">
    <div className="utility-card">
      <p className="site-eyebrow">Explore Maharashtra · 404</p>
      <h1>This trail ends here.</h1>
      <p>We couldn’t find that page. Explore our destination guides to find your next stop.</p>
      <div className="site-actions"><Link className="site-button" href="/">Back to home</Link><Link className="site-button secondary" href="/hills">Explore hill stations</Link></div>
    </div>
  </section>;
}
