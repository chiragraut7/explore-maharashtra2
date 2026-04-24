'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, useScroll, useSpring } from 'framer-motion';

// Components
import Banner from '../../components/commonComponents/Banner';
import Overview from '../../components/commonComponents/Overview';
import Highlights from '../../components/commonComponents/Highlights';
import Activities from '../../components/commonComponents/Activities';
import Attractions from '../../components/commonComponents/Attractions';
import MarineLife from '../../components/commonComponents/UniversalContent';
import HowToReach from '../../components/commonComponents/HowToReach';

// Map (SAFE)
const MapContainer = dynamic(() => import('react-leaflet').then(m => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(m => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(m => m.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(m => m.Popup), { ssr: false });

type Props = {
  params: {
    category: string;
    id: string;
  };
  data: any;
};

export default function ItemPage({ params, data }: Props) {

  const category = params.category;
  const urlParamId = params.id;

  const [favorites, setFavorites] = useState<string[]>([]);
  const storageKey = `favs_${category}`;
  const isSaved = favorites.includes(urlParamId);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem(storageKey);
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const toggleFav = () => {
    let updated = [...favorites];
    if (isSaved) updated = updated.filter(i => i !== urlParamId);
    else updated.push(urlParamId);

    setFavorites(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  if (!data) {
    return <div className="text-center py-5">Data not found</div>;
  }

  const position = [
    data?.coordinates?.lat || 16.059,
    data?.coordinates?.lng || 73.462,
  ];

  return (
    <>
      {/* Progress */}
      <motion.div style={{
        scaleX,
        height: '4px',
        background: data.color || '#ff5722',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9999
      }} />

      {/* ❤️ Favorite */}
      <div className="fav-single-btn">
        <button
          onClick={toggleFav}
          className={`glass-heart-btn ${isSaved ? 'active' : ''}`}
        >
          {isSaved ? '❤️' : '🤍'}
        </button>
      </div>

      {/* Banner */}
      <Banner
        title={data.title}
        subtitle={data.subtitle}
        category={category}
        image={data.insideBannerImage ?? data.bannerImage}
        color={data.color}
      />

      <div className="container-fluid py-5">
        <div className="row">

          {/* Sidebar */}
          <aside className="col-lg-2 d-none d-lg-block">
            <div className="sticky-top" style={{ top: '100px' }}>
              <nav className="bg-white p-3 rounded-4 shadow-sm border">
                {['overview','highlights','geography','activities','attractions','reach'].map((id) => (
                  <a key={id} href={`#${id}`} className="nav-link-item mb-2">
                    {id}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="col-lg-9">

            <div id="overview"><Overview content={data.overview} color={data.color} /></div>
            <div id="highlights"><Highlights highlights={data.highlights} color={data.color} /></div>

            {/* 🌍 MAP SECTION */}
            <div id="geography" className="mb-5">
              <div style={{ height: 350 }}>
                {mounted && (
                  <MapContainer
                    key={position.join('-')}
                    center={position as any}
                    zoom={13}
                    style={{ height: "100%", width: "100%" }}
                  >
                    <TileLayer
                      url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    />
                    <Marker position={position as any}>
                      <Popup>Location</Popup>
                    </Marker>
                  </MapContainer>
                )}
              </div>
            </div>

            <div id="activities"><Activities activities={data.activities} color={data.color} category={category} /></div>
            <div id="attractions">
              <Attractions items={data.attractions} color={data.color} category={category} />
              {data.marineLife && <MarineLife content={data.marineLife} color={data.color} />}
            </div>

            <div id="reach"><HowToReach transport={data.howToReach} color={data.color} /></div>

          </div>
        </div>
      </div>

      {/* ✅ FULL CSS INSIDE PAGE */}
      <style jsx global>{`
        div[id] {
          scroll-margin-top: 100px;
        }

        .leaflet-container {
          width: 100%;
          height: 100%;
        }

        .nav-link-item {
          display: block;
          padding: 10px;
          border-radius: 8px;
          text-decoration: none;
          transition: 0.3s;
        }

        .nav-link-item:hover {
          background: #f8f9fa;
        }

        .fav-single-btn {
          position: fixed;
          top: 100px;
          right: 30px;
          z-index: 10000;
        }

        .glass-heart-btn {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(10px);
          border: 1px solid #ddd;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .glass-heart-btn.active {
          background: #fff;
        }

        @media (max-width: 768px) {
          .fav-single-btn {
            top: 80px;
            right: 20px;
          }
        }
      `}</style>
    </>
  );
}