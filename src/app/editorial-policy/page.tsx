import Link from 'next/link';
import JournalIntro from '../components/commonComponents/JournalIntro';
import type { Metadata } from 'next';
import { EDITORIAL_DISCLOSURE, EDITORIAL_POLICY } from '@/lib/editorial';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Editorial & Fact-Checking Policy',
  description: 'How Explore Maharashtra handles AI assistance, sources, transport, travel costs, safety information and corrections.',
  alternates: { canonical: `${SITE_URL}/editorial-policy` },
};

export default function EditorialPolicyPage() {
  return <article className="editorial-page editorial-journal">
    <JournalIntro eyebrow="Behind every guide" title={<>Our editorial<br /><em>standards.</em></>} description="Useful travel advice starts with showing what is known, where it came from and what still needs checking." />
    <aside className="editorial-notice" aria-label="Content transparency"><p>{EDITORIAL_DISCLOSURE}</p></aside>
    <nav aria-label="Editorial policy contents"><ul>{EDITORIAL_POLICY.map(section => <li key={section.id}><Link href={`#${section.id}`}>{section.title}</Link></li>)}</ul></nav>
    {EDITORIAL_POLICY.map(section => <section key={section.id} id={section.id}><h2>{section.title}</h2>{section.paragraphs.map(text => <p key={text}>{text}</p>)}</section>)}
    <footer><Link href="/contact">Send a correction</Link>{' · '}<Link href="/about#publisher">About the publisher</Link></footer>
  </article>;
}
