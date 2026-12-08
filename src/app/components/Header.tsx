"use client";
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useLanguage } from './context/LanguageContext';
import Translator from './commonComponents/Translator';
import { CATEGORIES } from '@/lib/site';

const destinations = [
  { title: 'Beaches', href: '/beaches' }, { title: 'Hill stations', href: '/hills' },
  { title: 'Forts', href: '/forts' }, { title: 'Nature', href: '/nature' },
  { title: 'Religious', href: '/religious' }, { title: 'Culture', href: '/culture' }, { title: 'Cuisine', href: '/cuisine' },
  { title: 'Distances', href: '/distances' },
];
const information = [
  { title: 'History of Maharashtra', href: '/history' },
  { title: 'About Us', href: '/about' }, { title: 'Contact Us', href: '/contact' },
  { title: 'Editorial Standards', href: '/editorial-policy' },
  { title: 'Privacy Policy', href: '/privacy-policy' }, { title: 'Terms of Service', href: '/terms' },
];
export default function Header() {
  const { language, setLanguage } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const [savedOnly, setSavedOnly] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const category = pathname.split('/').filter(Boolean);
  const storageKey = category.length === 1 && (CATEGORIES as readonly string[]).includes(category[0]) ? `favs_${category[0]}` : '';

  useEffect(() => {
    setOpen(false);
    setSavedOnly(false);
    const update = () => {
      try { const saved = JSON.parse(localStorage.getItem(storageKey) || '[]'); setCount(storageKey && Array.isArray(saved) ? saved.length : 0); }
      catch { setCount(0); }
    };
    update();
    window.addEventListener('favorites_updated', update);
    return () => window.removeEventListener('favorites_updated', update);
  }, [pathname, storageKey]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const main = document.querySelector('main');
    const footer = document.querySelector('body > div footer, main + footer');
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');
    menu.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
      if (event.key === 'Tab') {
        const controls = [toggle.current, ...Array.from(menu.current?.querySelectorAll<HTMLElement>('a,button') || [])].filter(Boolean) as HTMLElement[];
        const current = controls.indexOf(document.activeElement as HTMLElement);
        const next = (current + (event.shiftKey ? -1 : 1) + controls.length) % controls.length;
        event.preventDefault(); controls[next]?.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => { document.body.style.overflow = previousOverflow; main?.removeAttribute('inert'); footer?.removeAttribute('inert'); document.removeEventListener('keydown', handleKey); };
  }, [open]);

  const renderLink = (item: { title: string; href: string }) => <li key={item.href}>
    <Link href={item.href} aria-current={pathname === item.href ? 'page' : undefined} onClick={() => setOpen(false)}><Translator text={item.title} targetLang={language} /></Link>{' '}
  </li>;
  return <header className="site-header">
    <div className="site-header-inner">
      <Link href="/" className="site-logo"><Image src="/assets/images/logo.png" alt="Explore Maharashtra home" width={180} height={50} priority /></Link>
      <nav className="site-desktop-nav" aria-label="Destinations"><ul>{destinations.map(renderLink)}</ul></nav>
      <div className="site-header-actions">
        {count > 0 && <button className="site-saved-button" aria-pressed={savedOnly} onClick={() => { const next = !savedOnly; setSavedOnly(next); window.dispatchEvent(new CustomEvent('toggle_fav_filter', { detail: next })); }}><span aria-hidden="true">♥</span>{' '}<span>{count}</span><span className="visually-hidden"> saved destinations; toggle saved filter</span></button>}
        <button ref={toggle} className="site-menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}><span aria-hidden="true">{open ? '×' : '☰'}</span><span className="site-menu-label">Menu</span></button>
      </div>
    </div>
    <div id="site-navigation" ref={menu} className="site-menu-panel" hidden={!open}>
      <div className="site-menu-grid">
        <nav aria-label="Explore"><p className="site-eyebrow">Explore</p><ul>{[{ title: 'Home', href: '/' }, ...destinations].map(renderLink)}</ul></nav>
        <nav aria-label="About and policies"><p className="site-eyebrow">About &amp; policies</p><ul>{information.map(renderLink)}</ul>
          <button className="site-button secondary mt-4" onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}>{language === 'en' ? 'मराठी' : 'English'}</button>
        </nav>
      </div>
    </div>
  </header>;
}
