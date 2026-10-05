import Image from 'next/image';
import type { ReactNode } from 'react';

export default function JournalIntro({ eyebrow, title, description, image, imageAlt = '', children }: {
  eyebrow: ReactNode; title: ReactNode; description?: ReactNode;
  image?: string; imageAlt?: string; children?: ReactNode;
}) {
  return <header className={`journal-intro${image ? ' journal-intro-illustrated' : ''}`}>
    <div><p className="site-eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="journal-intro-description">{description}</p>}{children}</div>
    {image && <figure><Image src={image} alt={imageAlt} fill priority sizes="(max-width: 767px) 100vw, 40vw" /></figure>}
  </header>;
}
