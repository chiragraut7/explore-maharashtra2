'use client';
import { useEffect, useState } from 'react';
import GuideText from './GuideText';

export default function GuideNavigation({ sections }: { sections: { id: string; title: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-110px 0px -55% 0px' });
    sections.forEach(({ id }) => { const element = document.getElementById(id); if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, [sections]);

  if (!sections.length) return null;
  return <nav className="guide-toc" aria-label="In this guide">
    <p className="site-eyebrow"><GuideText text="In this guide" /></p>
    <ul>{sections.map(section => <li key={section.id}>
      <a href={`#${section.id}`} aria-current={active === section.id ? 'location' : undefined} onClick={() => setActive(section.id)}>
        <GuideText text={section.title} />
      </a>{' '}
    </li>)}</ul>
  </nav>;
}
