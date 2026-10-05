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
    <span aria-hidden="true">{saved ? '♥' : '♡'}</span>{' '}{saved ? 'Saved guide' : 'Save this guide'}
  </button>{message && <p role="status">{message}</p>}</div>;
}
