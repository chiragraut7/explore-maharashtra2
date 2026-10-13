'use client';

// src/app/[category]/CategoryPageClient.tsx
// ✅ This is the extracted client component.
// It receives `initialItems` from the server component (already fetched),
// so the page renders fully on first load — no empty flash for Google.

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { useLanguage } from '../components/context/LanguageContext';
import Translator from "../components/commonComponents/Translator";
import dynamic from "next/dynamic";
import React from "react";
import NativeAd from "../components/Ads/NativeAd";

const MapExplorer = dynamic(() => import("../components/MapExplorer"), {
  ssr: false,
  loading: () => (
    <div className="map-skeleton d-flex align-items-center justify-content-center bg-dark rounded-5 h-100">
      <div className="text-center">
        <div className="spinner-grow text-warning mb-3"></div>
        <p className="text-white/50 small fw-bold tracking-widest uppercase">Initializing Atlas...</p>
      </div>
    </div>
  )
});

type ViewMode = 'timeline' | 'grid' | 'list' | 'map';

interface Props {
  videoSection?: React.ReactNode;
  category: string;
  // ✅ KEY CHANGE: items come in as a prop from the server, not fetched in useEffect
  initialItems: any[];
}

export default function CategoryPageClient({ category, initialItems, videoSection }: Props) {
  const { language } = useLanguage();

  // ✅ Seed state with server-fetched items — no loading flash
  const [items, setItems] = useState<any[]>(initialItems);
  const [searchTerm, setSearchTerm] = useState("");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  

  const isCulture = category?.toLowerCase() === 'culture';

  const [locationMessage, setLocationMessage] = useState('');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);

  const containerRef = useRef(null);

  const storageKey = `favs_${category}`;
  const getBannerImage = (cat: string) => `/assets/images/bannerImages/${cat === 'beaches' ? 'beahces' : cat}.jpg`;

  useEffect(() => {
    if (isCulture && viewMode === 'map') setViewMode('grid');
    const savedFavs = localStorage.getItem(storageKey);
    if (savedFavs) setFavorites(JSON.parse(savedFavs));
    AOS.init({ duration: 800, once: false });



  }, [category]);

  // ✅ If items prop changes (e.g. hot reload in dev), sync state
  useEffect(() => {
    setItems(initialItems);
  }, [initialItems]);

  useEffect(() => {
    setFavoritesOnly(false);
    const filter = (event: Event) => setFavoritesOnly(Boolean((event as CustomEvent<boolean>).detail));
    const clear = () => {
      setFavorites([]);
      setFavoritesOnly(false);
      localStorage.removeItem(storageKey);
      window.dispatchEvent(new Event('favorites_updated'));
    };
    window.addEventListener('toggle_fav_filter', filter);
    window.addEventListener('req_clear_favs', clear);
    return () => {
      window.removeEventListener('toggle_fav_filter', filter);
      window.removeEventListener('req_clear_favs', clear);
    };
  }, [storageKey]);

  const requestLocation = () => {
    if (!navigator.geolocation) { setLocationMessage('Location is not supported in this browser.'); return; }
    setLocationMessage('Finding your location...');
    navigator.geolocation.getCurrentPosition(
      pos => { setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }); setLocationMessage('Distances now use your location.'); },
      () => setLocationMessage('Location unavailable. You can still browse every destination.')
    );
  };

  const calculateDistance = (lat2: number, lon2: number) => {
    if (!userCoords) return null;
    const R = 6371;
    const dLat = (lat2 - userCoords.lat) * Math.PI / 180;
    const dLon = (lon2 - userCoords.lng) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(userCoords.lat * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  };

  const toggleFavorite = (e: React.MouseEvent, itemId: string) => {
    e.stopPropagation();
    const updatedFavs = favorites.includes(itemId) ? favorites.filter(id => id !== itemId) : [...favorites, itemId];
    setFavorites(updatedFavs);
    localStorage.setItem(storageKey, JSON.stringify(updatedFavs));
    window.dispatchEvent(new Event('favorites_updated'));
  };

  const handleShare = (e: React.MouseEvent, item: any) => {
    e.stopPropagation();
    const url = typeof window !== 'undefined' ? `${window.location.origin}/${category}/${item.urlId || item.id}` : "";
    if (navigator.share) {
      navigator.share({ title: item.title, text: item.subtitle, url }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url);
      alert("Link copied to clipboard!");
    }
  };

  const filteredItems = items.filter(item =>
    (item.title || item.name || "").toLowerCase().includes(searchTerm.toLowerCase()) &&
    (!favoritesOnly || favorites.includes(item.urlId || item.id))
  );

  const categoryIntroductions: Record<string, string> = {
    beaches: "Maharashtra's Konkan coast combines quiet fishing villages, historic sea forts, water sports, and long stretches of Arabian Sea shoreline. Use this guide to compare beaches by character, access, nearby attractions, and the season that suits your trip.",
    hills: "The Sahyadris offer more than scenic viewpoints. Maharashtra's hill stations bring together forest walks, historic trails, local produce, waterfalls, and practical weekend routes from Mumbai and Pune.",
    forts: "Maharashtra's forts preserve the military history of the Deccan in hilltop citadels, coastal strongholds, and passes through the Sahyadri ranges. Each guide explains the setting, approach, history, and what to plan before a visit.",
    nature: "Maharashtra's protected forests, plateaus, waterfalls, and wildlife habitats change dramatically with the seasons. Explore these guides for landscape context, responsible travel notes, access details, and nearby experiences.",
    religious: "Maharashtra's pilgrimage routes connect ancient temples, sacred rivers, historic towns, and living traditions. These guides provide cultural context alongside practical information for planning a respectful visit.",
    culture: "Maharashtra's identity is expressed through festivals, folk theatre, music, craft, food, and community traditions. Discover the history and meaning behind each cultural practice rather than treating it as a simple tourist attraction.",
  };
  const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);
  const guideTitle = category === 'hills' ? 'Hill stations' : categoryTitle;

  return (
    <div className="journal-destinations min-vh-100 bg-page-gradient overflow-x-hidden" ref={containerRef} style={{ position: 'relative' }}>

      {/* --- HERO SECTION --- */}
      <header className={`category-hero-container ${viewMode === 'map' ? 'hero-map-mode' : ''}`}>
        <div className="hero-image-wrapper">
          <Image src={getBannerImage(category)} alt={`${category} of Maharashtra`} fill priority className="object-fit-cover shadow-inner" />
          <div className="hero-overlay-gradient" />
        </div>

        <div className="container text-center z-10 position-relative hero-content-box">
          <motion.div initial={false} animate={{ opacity: 1, y: 0 }}>
            <div className="editorial-pill mb-3">
              <span className="dot"></span>
              <Translator text="Maharashtra Heritage Guide" targetLang={language} />
            </div>
            <h1 className={`${viewMode === 'map' ? 'h3 mb-3' : 'display-1 mb-4'} text-white fw-black text-uppercase hero-title transition-all duration-700`}>
              <Translator text={({ beaches: 'The Konkan coast', hills: 'Into the Sahyadris', forts: 'Stories in stone', nature: 'The wild side', religious: 'Sacred journeys', culture: 'Living traditions' } as Record<string, string>)[category] || category} targetLang={language} />
            </h1>
            {/* ✅ Show count from server data */}
            <p className="text-white opacity-75 small mb-4">
              {filteredItems.length} destinations
            </p>
          </motion.div>

        </div>
      </header>
      <div className="container explorer-toolbar">
        <label className="explorer-search"><i className="fas fa-search" aria-hidden="true" /><span className="visually-hidden">Search destinations</span><input type="search" placeholder="Find your next destination…" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} /></label>
        <div className="explorer-view-switch" role="group" aria-label="Destination view">
          {[{ mode: 'timeline', icon: 'fa-route', label: 'Timeline' }, { mode: 'grid', icon: 'fa-border-all', label: 'Grid' }, { mode: 'list', icon: 'fa-list-ul', label: 'List' }, ...(!isCulture ? [{ mode: 'map', icon: 'fa-map', label: 'Atlas' }] : [])].map(view => <button type="button" key={view.mode} aria-pressed={viewMode === view.mode} aria-controls="explorer-results" onClick={() => setViewMode(view.mode as ViewMode)}><i className={`fas ${view.icon}`} aria-hidden="true" /><span>{view.label}</span></button>)}
        </div>
      </div>

      {/* --- CONTENT AREA --- */}
      <section className="container explorer-content">
        {viewMode !== 'map' && (
          <section className="category-editorial-intro" aria-labelledby="category-guide-title">
            <div className="category-editorial-heading">
              <p className="category-editorial-eyebrow"><span aria-hidden="true" />Explore Maharashtra</p>
              <h2 id="category-guide-title" className="category-editorial-title">
                {guideTitle} in <span>Maharashtra</span>
              </h2>
            </div>
            <div className="category-editorial-copy">
              <p className="category-editorial-label">Your practical travel guide</p>
              <p className="category-editorial-description">{categoryIntroductions[category] || `Explore notable ${category} across Maharashtra with practical planning information and local context.`}</p>
              <div className="category-editorial-meta">
                <span><i className="fas fa-compass" aria-hidden="true" />{items.length} {isCulture ? 'cultural guides' : 'destinations to explore'}</span>
                <span><i className="fas fa-map-signs" aria-hidden="true" />Local context &amp; travel tips</span>
              </div>
            </div>
          </section>
        )}
        {videoSection}
        <div className="explorer-results-heading"><div><p className="site-eyebrow">{viewMode === 'map' ? 'Find your bearings' : viewMode === 'timeline' ? 'One discovery at a time' : viewMode === 'list' ? 'Compare your next stops' : 'Places worth exploring'}</p><h2>{viewMode === 'map' ? 'Your Maharashtra atlas' : viewMode === 'timeline' ? 'Follow your curiosity' : viewMode === 'list' ? 'A closer look at every place' : 'Find your next escape'}</h2></div><span role="status">{filteredItems.length} {isCulture ? 'guides' : 'destinations'}</span></div>
        <div id="explorer-results">
        {filteredItems.length === 0 ? <div className="empty-results" role="status"><i className="fas fa-compass" aria-hidden="true" /><h2>No destinations found</h2><p>Try another name or browse the full collection.</p><button className="site-button" onClick={() => { setSearchTerm(''); setFavoritesOnly(false); }}>Show all destinations</button></div> : viewMode === 'map' && !isCulture ? (
          <div className="explorer-atlas">
            <aside className="explorer-atlas-sidebar"><div className="explorer-atlas-intro"><p className="site-eyebrow">On the map</p><h3>Pick a place. Start a story.</h3><p>Select a marker for a guide and directions.</p><button className="site-button secondary" type="button" onClick={requestLocation}><i className="fas fa-location-crosshairs" aria-hidden="true" /> Use my location</button><p role="status" className="explorer-location-status">{locationMessage}</p></div><div className="explorer-atlas-places">{filteredItems.map((item, index) => <Link key={item.id} href={`/${category}/${item.urlId || item.id}`}><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{item.title}</strong><small>{item.coordinates ? 'View destination guide' : 'Guide available · location not mapped'}</small></div><span aria-hidden="true">↗</span></Link>)}</div></aside>
            <div className="explorer-atlas-map"><MapExplorer locations={filteredItems} category={category} userCoords={userCoords} /><div className="explorer-map-note"><i className="fas fa-map-pin" aria-hidden="true" /> {filteredItems.filter(item => item.coordinates).length} mapped places · Select a marker to explore</div></div>
          </div>
        ) : (
          <div className={`explorer-destinations explorer-${viewMode}`}>
            {filteredItems.map((item, index) => {
              const currentId = item.urlId || item.id;
              const distance = item.coordinates ? calculateDistance(item.coordinates.lat, item.coordinates.lng) : null;
              return <React.Fragment key={currentId}>
                {index > 0 && index % 6 === 0 && <div className="explorer-ad"><NativeAd slot="4165467790" /></div>}
                <article className="explorer-destination" data-side={index % 2 === 0 ? 'left' : 'right'}>
                  {viewMode === 'timeline' && <span className="explorer-step" aria-label={`Destination ${index + 1}`}>{String(index + 1).padStart(2, '0')}</span>}
                  <Link className="explorer-destination-image" href={`/${category}/${currentId}`} tabIndex={-1} aria-hidden="true"><Image src={item.bannerImage || '/assets/images/nature-placeholder.jpg'} alt="" fill sizes={viewMode === 'grid' ? '(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw' : '(max-width: 767px) 40vw, 35vw'} /></Link>
                  <div className="explorer-destination-copy"><div className="explorer-card-topline"><span className="site-eyebrow">{guideTitle}</span>{distance !== null && <span className="explorer-distance">{distance} km away</span>}</div><h3><Link href={`/${category}/${currentId}`}>{item.title}</Link></h3><p>{item.subtitle}</p><div className="explorer-card-footer"><Link className="explorer-guide-link" href={`/${category}/${currentId}`}>Explore guide <span aria-hidden="true">↗</span></Link><div className="explorer-card-actions"><button type="button" aria-label={`${favorites.includes(currentId) ? 'Unsave' : 'Save'} ${item.title}`} aria-pressed={favorites.includes(currentId)} onClick={e => toggleFavorite(e, currentId)}><i className={`${favorites.includes(currentId) ? 'fas' : 'far'} fa-heart`} aria-hidden="true" /></button><button type="button" aria-label={`Share ${item.title}`} onClick={e => handleShare(e, item)}><i className="fas fa-arrow-up-from-bracket" aria-hidden="true" /></button></div></div></div>
                </article>
              </React.Fragment>;
            })}
          </div>
        )}
        </div>

      </section>

      {/* Styles kept exactly as original */}
      <style jsx global>{`
        .visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
        :root { --p-gradient: linear-gradient(135deg, #ff5722 0%, #ff9f43 100%); }
        .bg-page-gradient { background: #fdfdfd; }
        .category-hero-container { height: 75vh; transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1); position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden; background: #000; }
        .hero-map-mode { height: 35vh; border-bottom: 3px solid rgba(255, 193, 7, 0.3); }
        .hero-image-wrapper { position: absolute; inset: 0; z-index: 1; }
        .hero-overlay-gradient { position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.9)); z-index: 2; }
        .hero-title { font-size: clamp(2.5rem, 8vw, 6rem); letter-spacing: -3px; }
        .luxury-search-bar { background: rgba(255, 255, 255, 0.1); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.2); border-radius: 100px; padding: 12px 25px; display: flex; align-items: center; color: white; }
        .luxury-search-bar input { background: transparent; border: none; color: white; outline: none; width: 100%; font-weight: 500; }
        .luxury-switcher { background: rgba(255, 255, 255, 0.1); backdrop-filter: blur(15px); padding: 6px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.15); display: flex; gap: 4px; }
        .switcher-btn { position: relative; border: none; background: transparent; padding: 10px 18px; border-radius: 14px; color: rgba(255,255,255,0.6); display: flex; align-items: center; gap: 10px; font-size: 0.8rem; font-weight: 700; transition: 0.3s; z-index: 1; text-transform: uppercase; }
        .switcher-btn.active { color: #000; }
        .active-bg { position: absolute; inset: 0; background: #ff5722; border-radius: 14px; z-index: -1; }
        .weather-container-luxury { position: absolute; top: 25px; left: 25px; z-index: 1100; background: rgba(10, 10, 10, 0.75); backdrop-filter: blur(15px); padding: 12px 20px; border-radius: 24px; border: 1px solid rgba(255, 255, 255, 0.15); color: white; cursor: pointer; transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
        .weather-main-icon { width: 40px; height: 40px; background: var(--p-gradient); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; }
        .weather-temp-large { font-size: 1.6rem; font-weight: 900; line-height: 1; }
        .weather-label { font-size: 0.65rem; text-transform: uppercase; opacity: 0.6; }
        .map-wrapper-premium { height: 70vh; border-radius: 40px; border: 10px solid #fff; position: relative; overflow: hidden; background:#111 }
        .map-section-active { padding: 20px; }
        .luxury-card { height: 420px; position: relative; z-index: 5; transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1); cursor: pointer; box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5); }
        .card-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.2) 50%, transparent 100%); z-index: 2; transition: opacity 0.5s ease; }
        .card-actions { position: absolute; top: 20px; left: 20px; right: 20px; z-index: 10; display: flex; justify-content: space-between; align-items: center; pointer-events: none; }
        .action-btn { pointer-events: auto; background: rgba(255, 255, 255, 0.1); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.2); width: 44px; height: 44px; border-radius: 50%; color: white; display: flex; align-items: center; justify-content: center; transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .action-btn:hover { background: #ff5722; color: #000; transform: scale(1.1) rotate(10deg); }
        .action-btn.active { background: #ff5722; border-color: #ff5722; }
        .card-content { position: absolute; bottom: 0; width: 100%; z-index: 10; }
        .hover-reveal-grid { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.4s ease-in-out, opacity 0.3s; opacity: 0; }
        .hover-reveal-grid.show { grid-template-rows: 1fr; opacity: 1; margin-top: 12px; }
        .list-card-premium { border-left: 5px solid #ff5722 !important; transition: 0.3s; }
        .btn-view-premium { background: #111; color: #fff; border-radius: 100px; padding: 7px 18px; font-size: 0.7rem; font-weight: 800; text-decoration: none; display: flex; align-items: center; }
        .category-editorial-intro { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: clamp(28px, 5vw, 72px); align-items: center; margin-bottom: clamp(36px, 5vw, 64px); padding: clamp(24px, 4vw, 52px); background: linear-gradient(120deg, #fff8ed, #fffdf9); border: 1px solid #ece2d4; border-radius: 24px; position: relative; }
        .category-editorial-eyebrow { display: flex; align-items: center; gap: 10px; margin: 0 0 18px; color: #94502c; font-size: 0.7rem; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase; }
        .category-editorial-eyebrow > span { width: 24px; height: 2px; background: #c16a3c; flex-shrink: 0; }
        .category-editorial-intro .category-editorial-title { margin: 0; padding: 0; text-align: left; color: #243d32; font-size: clamp(1.9rem, 3.4vw, 3rem); line-height: 1.15; font-weight: 700; letter-spacing: -0.04em; text-wrap: balance; }
        .category-editorial-title > span { display: block; color: #a85530; }
        .category-editorial-copy { min-width: 0; padding-left: clamp(24px, 3vw, 40px); border-left: 1px solid #e5d8c6; }
        .category-editorial-label { margin: 0 0 12px; color: #283e33; font-size: 0.95rem; font-weight: 700; }
        .category-editorial-description { margin: 0; color: #565e58; font-size: 1rem; line-height: 1.85; max-width: 65ch; }
        .category-editorial-meta { display: flex; flex-wrap: wrap; gap: 12px 24px; margin-top: 24px; color: #5c6259; font-size: 0.75rem; font-weight: 600; }
        .category-editorial-meta > span { display: inline-flex; align-items: center; gap: 8px; }
        .category-editorial-meta i { color: #a85530; }
        .timeline-wrapper { position: relative; }
        @media (max-width: 767px) {
          .category-editorial-intro { grid-template-columns: minmax(0, 1fr); gap: 24px; border-radius: 20px; }
          .category-editorial-copy { padding: 24px 0 0; border-left: 0; border-top: 1px solid #e5d8c6; }
          .category-editorial-description { font-size: 0.95rem; line-height: 1.75; }
          .category-editorial-meta { gap: 12px 20px; margin-top: 20px; }
        }
        .timeline-track { position: absolute; left: 50%; top: 0; bottom: 0; transform: translateX(-50%); width: 2px; background: #e9ecef; }
        .timeline-progress { width: 100%; height: 100%; background: #ff5722; transform-origin: top; }
        .timeline-dot { width: 22px; height: 22px; border-radius: 50%; background: white; border: 4px solid #ff5722; }
        .dist-badge { background: rgba(255,255,255,0.2); backdrop-filter: blur(5px); color: rgba(0,0,0,0.95); padding: 4px 12px; border-radius: 100px; font-size: 0.7rem; font-weight: 700; }
        .btn-luxury-action { display: flex; align-items: center; justify-content: center; width: 100%; padding: 14px; margin-top: 15px; background: var(--p-gradient); border-radius: 14px; color: white; font-weight: 800; font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1.5px; text-decoration: none; transition: all 0.3s ease; border: none; }
        .line-clamp-1 { display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        @keyframes pulse { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.4); opacity: 0.6; } 100% { transform: scale(1); opacity: 1; } }
        .editorial-pill { display: inline-flex; align-items: center; background: rgba(255, 255, 255, 0.08); backdrop-filter: blur(12px); padding: 8px 24px; border-radius: 100px; border: 1px solid rgba(255, 255, 255, 0.15); color: rgba(255, 255, 255, 0.9); font-size: 0.75rem; letter-spacing: 4px; font-weight: 800; text-transform: uppercase; }
        .editorial-pill .dot { width: 8px; height: 8px; background: #ff5722; border-radius: 50%; margin-right: 12px; animation: pulse 2s infinite; }
      `}</style>
    </div>
  );
}
