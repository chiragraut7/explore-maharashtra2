'use client';

import { useEffect, useRef, useState } from 'react';
import type { ModalData } from '@/type/types';
import Translator from '../components/commonComponents/Translator';
import { useLanguage } from '../components/context/LanguageContext';
import styles from './history.module.css';

export default function HistoryDetails({ chapters }: { chapters: ModalData[] }) {
  const [selected, setSelected] = useState<ModalData | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const { language } = useLanguage();
  const clean = (text: string) => text.replace(/^[^\p{L}\p{N}]+/u, '');
  const t = (text: string) => <Translator text={text} targetLang={language} />;
  const trigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selected) return;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
      trigger.current?.focus({ preventScroll: true });
    };
  }, [selected]);

  return <>
    <div className={styles.timeline} id="history-timeline">
      {chapters.map((chapter, index) => <section className={styles.chapter} key={chapter.id} id={chapter.id.replace(/^#/, '')}>
        <span className={styles.chapterNumber}>{String(index + 1).padStart(2, '0')}</span><div className={styles.chapterCopy}>
        <span className={styles.kicker}>CHAPTER {String(index + 1).padStart(2, '0')}</span><h2>{clean(chapter.title)}</h2>
        <p>{chapter.sections?.find(section => section.type === 'p')?.text}</p>
        <button type="button" className={styles.detailsButton} aria-haspopup="dialog"
          aria-label={`View details: ${chapter.title}`}
          onClick={event => { trigger.current = event.currentTarget; setSelected(chapter); }}>
          View details <span aria-hidden="true">↗</span>
        </button></div>
      </section>)}
    </div>
    <dialog ref={dialog} className={styles.dialog} data-lenis-prevent aria-label={selected?.title || 'History details'}
      onCancel={() => setSelected(null)} onClose={() => setSelected(null)}
      onClick={event => { if (event.target === event.currentTarget) setSelected(null); }}>
      {selected && <div className={styles.panel}>
        <div className={styles.toolbar}><span><i className="fas fa-book-open" aria-hidden="true" /> Heritage journal</span>
          <button type="button" autoFocus onClick={() => setSelected(null)} aria-label="Close history details">Close ×</button>
        </div>
        <div className={styles.content} data-lenis-prevent tabIndex={0} role="region" aria-label="History article">
          <header className={styles.readingHeader}><span className={styles.kicker}>FROM THE MAHARASHTRA ARCHIVE</span><h2>{t(clean(selected.title))}</h2><span className={styles.readingRule} /></header>
          <div className={styles.readingBody}>{selected.sections?.map((section, index) => {
            if (section.type === 'h4' || section.type === 'h5') return <h3 key={index}>{t(clean(section.text || ''))}</h3>;
            if (section.type === 'p') return <p key={index}>{t(section.text || '')}</p>;
            if (section.type === 'ul') return <ul key={index}>{section.items?.map((item, i) => <li key={i}>{t(item)}</li>)}</ul>;
            return null;
          })}</div>
          <footer className={styles.footer}><span>Explore more of Maharashtra’s story.</span><button type="button" onClick={() => setSelected(null)}>Back to timeline <span aria-hidden="true">↗</span></button></footer>
        </div>
      </div>}
    </dialog>
  </>;
}
