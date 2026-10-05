import Link from 'next/link';
export const metadata = { title: 'Dashboard unavailable', robots: { index: false, follow: true } };
export default function Page() {
 return <section className="utility-page"><div className="utility-card"><p className="site-eyebrow">Explore Maharashtra</p><h1>Dashboard unavailable</h1><p>The management dashboard is not available. You can continue exploring our public destination guides.</p><Link className="site-button" href="/">Explore destinations</Link></div></section>;
}
