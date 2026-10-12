'use client';
import { useEffect, useState } from 'react';

function readSaved(key: string): string[] {
  try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value.filter(item => typeof item === 'string') : []; }
  catch { return []; }
}

export default function SaveDestination({ category, slug }: { category: string; slug: string }) {
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState('');
  const key = `favs_${category}`;
  useEffect(() => { setSaved(readSaved(key).includes(slug)); }, [key, slug]);
  function toggle() {
    try {
      const values = readSaved(key);
      const next = values.includes(slug) ? values.filter(value => value !== slug) : [...values, slug];
      localStorage.setItem(key, JSON.stringify(next));
      setSaved(next.includes(slug));
      window.dispatchEvent(new Event('favorites_updated'));
      setMessage('');
    } catch { setMessage('Your browser could not save this guide.'); }
  }
  return <div><button type="button" className="guide-save" aria-pressed={saved} onClick={toggle}>
    <svg className="guide-action-icon" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" /></svg>
    <span>{saved ? 'Saved guide' : 'Save this guide'}</span>
  </button>{message && <p role="status">{message}</p>}</div>;
}
