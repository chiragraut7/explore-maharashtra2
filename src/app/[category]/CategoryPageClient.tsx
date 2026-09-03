'use client';

// src/app/[category]/CategoryPageClient.tsx
// ✅ This is the extracted client component.
// It receives `initialItems` from the server component (already fetched),
// so the page renders fully on first load — no empty flash for Google.

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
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
  category: string;
  // ✅ KEY CHANGE: items come in as a prop from the server, not fetched in useEffect
  initialItems: any[];
}

export default function CategoryPageClient({ category, initialItems }: Props) {
  const { language } = useLanguage();

  // ✅ Seed state with server-fetched items — no loading flash
  const [items, setItems] = useState<any[]>(initialItems);
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>('timeline');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const isCulture = category?.toLowerCase() === 'culture';

  const [weather, setWeather] = useState<{ temp: number; text: string; icon: string; forecast: any[] } | null>(null);
  const [showForecast, setShowForecast] = useState(false);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 0%", "end 100%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const storageKey = `favs_${category}`;
  const getBannerImage = (cat: string) => `/assets/images/bannerImages/${cat === 'beaches' ? 'beahces' : cat}.jpg`;

  useEffect(() => {
    if (isCulture && viewMode === 'map') setViewMode('timeline');
    const savedFavs = localStorage.getItem(storageKey);
    if (savedFavs) setFavorites(JSON.parse(savedFavs));
    AOS.init({ duration: 800, once: false });

    // ✅ Only fetch weather if we have coordinates — no re-fetch of items
    if (initialItems[0]?.coordinates) {
      fetchWeatherData(initialItems[0].coordinates.lat, initialItems[0].coordinates.lng);
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      });
    }
  }, [category]);

  // ✅ If items prop changes (e.g. hot reload in dev), sync state
  useEffect(() => {
    setItems(initialItems);
  }, [initialItems]);

  const fetchWeatherData = async (lat: number, lon: number) => {
    try {
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max&timezone=auto`);
      const data = await res.json();
      const forecastData = data.daily.time.slice(1, 4).map((time: string, i: number) => ({
        date: new Date(time).toLocaleDateString('en-US', { weekday: 'short' }),
        temp: Math.round(data.daily.temperature_2m_max[i + 1]),
      }));
      setWeather({ temp: Math.round(data.current_weather.temperature), text: "Clear Sky", icon: "fa-cloud-sun", forecast: forecastData });
    } catch (e) { console.error("Weather error", e); }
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
    (item.title || item.name || "").toLowerCase().includes(searchTerm.toLowerCase())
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

  return (
    <div className="min-vh-100 bg-page-gradient overflow-x-hidden" ref={containerRef} style={{ position: 'relative' }}>

      {/* --- HERO SECTION --- */}
      <header className={`category-hero-container ${viewMode === 'map' ? 'hero-map-mode' : ''}`}>
        <div className="hero-image-wrapper">
          <Image src={getBannerImage(category)} alt={`${category} of Maharashtra`} fill priority className="object-fit-cover shadow-inner" />
          <div className="hero-overlay-gradient" />
        </div>

        <div className="container text-center z-10 position-relative hero-content-box">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="editorial-pill mb-3">
              <span className="dot"></span>
              <Translator text="Maharashtra Heritage Guide" targetLang={language} />
            </div>
            <h1 className={`${viewMode === 'map' ? 'h3 mb-3' : 'display-1 mb-4'} text-white fw-black text-uppercase hero-title transition-all duration-700`}>
              <Translator text={category} targetLang={language} />
            </h1>
            {/* ✅ Show count from server data */}
            <p className="text-white opacity-75 small mb-4">
              {filteredItems.length} destinations
            </p>
          </motion.div>

          <div className="row justify-content-center align-items-center g-3 px-3">
            <div className="col-md-5">
              <div className="luxury-search-bar shadow-2xl">
                <i className="fas fa-search me-3"></i>
                <input
                  type="text"
                  placeholder="Find a destination..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="col-auto">
              <div className="luxury-switcher">
                {[
                  { mode: 'timeline', icon: 'fa-route', label: 'Timeline' },
                  { mode: 'grid', icon: 'fa-th-large', label: 'Grid' },
                  { mode: 'list', icon: 'fa-list-ul', label: 'List' },
                  ...(!isCulture ? [{ mode: 'map', icon: 'fa-map-marked-alt', label: 'Atlas' }] : [])
                ].map((btn) => (
                  <button
                    key={btn.mode}
                    onClick={() => setViewMode(btn.mode as ViewMode)}
                    className={`switcher-btn ${viewMode === btn.mode ? 'active' : ''}`}
                  >
                    <i className={`fas ${btn.icon}`}></i>
                    <span className="btn-label">{btn.label}</span>
                    {viewMode === btn.mode && (
                      <motion.div layoutId="active-pill" className="active-bg" transition={{ type: "spring", bounce: 0.15, duration: 0.6 }} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* --- CONTENT AREA --- */}
      <section className={`${viewMode === 'map' ? 'map-section-active' : 'container py-5 position-relative'}`}>
        {viewMode !== 'map' && (
          <div className="category-editorial-intro mb-5">
            <p className="text-uppercase small fw-bold mb-2">Explore Maharashtra</p>
            <h2 className="h3 mb-3">A practical guide to {categoryTitle.toLowerCase()} in Maharashtra</h2>
            <p className="lead text-muted mb-0">{categoryIntroductions[category] || `Explore notable ${category} across Maharashtra with practical planning information and local context.`}</p>
          </div>
        )}
        <AnimatePresence mode="wait">
          {viewMode !== 'map' && (
            <motion.div className="fixed-top" style={{ scaleX: scrollYProgress, height: '4px', background: 'linear-gradient(90deg, #ff5722, #ff9f43)', transformOrigin: '0%', zIndex: 9999 }} />
          )}

          {viewMode === 'map' && !isCulture && (
            <motion.div key="map" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="map-wrapper-premium shadow-2xl position-relative">
              {weather && (
                <motion.div className={`weather-container-luxury ${showForecast ? 'expanded' : ''}`} onClick={() => setShowForecast(!showForecast)}>
                  <div className="d-flex align-items-center gap-3">
                    <div className="weather-main-icon"><i className={`fas ${weather.icon}`}></i></div>
                    <div className="text-start">
                      <div className="weather-temp-large text-white">{weather.temp}°C</div>
                      <div className="weather-label text-white/60">Forecast</div>
                    </div>
                  </div>
                </motion.div>
              )}
              <MapExplorer locations={filteredItems} category={category} userCoords={userCoords} />
            </motion.div>
          )}

          {viewMode === 'timeline' && (
            <motion.div key="timeline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="timeline-wrapper">
              <div className="timeline-track d-none d-md-block"><motion.div className="timeline-progress" style={{ scaleY }} /></div>
              {filteredItems.map((item, index) => {
                const isLeft = index % 2 === 0;
                const dist = item.coordinates ? calculateDistance(item.coordinates.lat, item.coordinates.lng) : null;
                const currentId = item.urlId || item.id;
                return (
                  <React.Fragment key={item.id}>
                    {index > 0 && index % 3 === 0 && (
                      <div className="row justify-content-center mb-5" data-aos="fade-up">
                        <div className="col-lg-8"><NativeAd slot="4165467790" /></div>
                      </div>
                    )}
                    <div className={`timeline-row d-flex w-100 mb-5 align-items-center ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
                      <div className="col-12 col-md-5">
                        <motion.div className="luxury-card shadow-xl rounded-5 overflow-hidden" onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)}>
                          <Image
                            src={item.bannerImage || '/assets/images/placeholder.jpg'}
                            // ✅ FIX: Use descriptive alt text, not empty string
                            alt={`${item.title} - ${item.subtitle || category + ' in Maharashtra'}`}
                            fill
                            className={`object-fit-cover transition-all duration-1000 ${hoveredIndex === index ? 'scale-110' : ''}`}
                          />
                          <div className="card-overlay" />
                          <div className="card-actions">
                            <button onClick={(e) => toggleFavorite(e, currentId)} className={`action-btn ${favorites.includes(currentId) ? 'active' : ''}`}><i className="fas fa-heart"></i></button>
                            {dist && <span className="dist-badge">{dist} km away</span>}
                            <button onClick={(e) => handleShare(e, item)} className="action-btn"><i className="fas fa-share-alt"></i></button>
                          </div>
                          <div className="card-content text-white p-4">
                            <h3 className="fw-bold h4 mb-1">{item.title}</h3>
                            <div className={`hover-reveal-grid ${hoveredIndex === index ? 'show' : ''}`}>
                              <div className="overflow-hidden">
                                <p className="small mb-3 opacity-80 line-clamp-2">{item.subtitle}</p>
                                <Link href={`/${category}/${currentId}`} className="btn-luxury-action">EXPLORE GUIDE</Link>
                              </div>
                            </div>
                            <motion.div animate={{ width: hoveredIndex === index ? '100%' : '40px' }} className="h-1 bg-warning mt-3 rounded-full" />
                          </div>
                        </motion.div>
                      </div>
                      <div className="col-md-2 d-none d-md-flex justify-content-center">
                        <div className="timeline-node"><div className="timeline-dot" /></div>
                      </div>
                      <div className="col-md-5"></div>
                    </div>
                  </React.Fragment>
                );
              })}
            </motion.div>
          )}

          {viewMode === 'grid' && (
            <motion.div key="grid" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {filteredItems.map((item, index) => (
                <React.Fragment key={item.id}>
                  {index > 0 && index % 3 === 0 && (
                    <div className="col-12 mb-4" data-aos="fade-up"><NativeAd slot="4165467790" /></div>
                  )}
                  <div className="col">
                    <div className="luxury-card rounded-5 overflow-hidden shadow-sm position-relative" style={{ height: '400px' }} onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)}>
                      <Image
                        src={item.bannerImage}
                        alt={`${item.title} - ${item.subtitle || category + ' in Maharashtra'}`}
                        fill
                        className="object-fit-cover transition-transform duration-700"
                        style={{ transform: hoveredIndex === index ? 'scale(1.1)' : 'scale(1)' }}
                      />
                      <div className="card-overlay" />
                      <div className="card-content position-absolute bottom-0 w-100 p-4 text-white z-10">
                        <h4 className="fw-bold h5 mb-1">{item.title}</h4>
                        <div className={`hover-reveal-grid ${hoveredIndex === index ? 'show' : ''}`}>
                          <div className="overflow-hidden">
                            <p className="small opacity-75 mb-3 line-clamp-2">{item.subtitle}</p>
                            <div className="d-flex gap-2">
                              <Link href={`/${category}/${item.urlId || item.id}`} className="btn-luxury-action flex-grow-1">DETAILS</Link>
                              <button onClick={(e) => handleShare(e, item)} className="action-btn"><i className="fas fa-share-alt"></i></button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </motion.div>
          )}

          {viewMode === 'list' && (
            <motion.div key="list" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="d-flex flex-column gap-3">
              {filteredItems.map((item, index) => {
                const dist = item.coordinates ? calculateDistance(item.coordinates.lat, item.coordinates.lng) : null;
                return (
                  <React.Fragment key={item.id}>
                    {index > 0 && index % 6 === 0 && (
                      <div className="w-100 my-2" data-aos="fade-up"><NativeAd slot="4165467790" /></div>
                    )}
                    <motion.div whileHover={{ x: 10 }} className="list-card-premium d-flex align-items-center gap-3 p-2 bg-white rounded-4 shadow-sm border border-light">
                      <div className="position-relative rounded-3 overflow-hidden shadow-sm" style={{ width: '110px', height: '75px', flexShrink: 0 }}>
                        <Image
                          src={item.bannerImage}
                          alt={item.title}
                          fill
                          className="object-fit-cover"
                        />
                      </div>
                      <div className="flex-grow-1 min-w-0 text-start">
                        <div className="d-flex align-items-center gap-2 mb-1">
                          <h6 className="mb-0 fw-bold text-dark text-truncate">{item.title}</h6>
                          {dist && <span className="badge bg-light text-dark border small">{dist} km</span>}
                        </div>
                        <p className="text-muted small mb-0 line-clamp-1 opacity-75">{item.subtitle}</p>
                      </div>
                      <div className="pe-2">
                        <Link href={`/${category}/${item.urlId || item.id}`} className="btn-view-premium">VIEW</Link>
                      </div>
                    </motion.div>
                  </React.Fragment>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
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
