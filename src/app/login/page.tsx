import Link from 'next/link';
export const metadata = { title: 'No account needed', robots: { index: false, follow: true } };
export default function Page() {
 return <section className="utility-page"><div className="utility-card"><p className="site-eyebrow">Explore Maharashtra</p><h1>No account needed</h1><p>You can read our travel guides and save destinations in this browser without signing in. Member sign-in is not available.</p><Link className="site-button" href="/">Explore destinations</Link></div></section>;
}
