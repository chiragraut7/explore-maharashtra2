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
import Gallery from '../../components/commonComponents/Gallery';

const Geography = dynamic(
  () => import('../../components/commonComponents/Geography'),
  { ssr: false }
);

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

  const [activeSection, setActiveSection] = useState('overview');
  const [favorites, setFavorites] = useState<string[]>([]);

  const storageKey = `favs_${category}`;
  const isSaved = favorites.includes(urlParamId);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    ['overview','highlights','geography','activities','attractions','reach']
      .forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });

    return () => observer.disconnect();
  }, []);

  const toggleFav = () => {
    let updated = [...favorites];
    if (isSaved) updated = updated.filter(f => f !== urlParamId);
    else updated.push(urlParamId);

    setFavorites(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  if (!data) {
    return <div className="text-center py-5">Data not found</div>;
  }

  const navLinks = [
    { id: 'overview', label: 'Overview', icon: 'fa-binoculars' },
    { id: 'highlights', label: 'Highlights', icon: 'fa-star' },
    { id: 'geography', label: 'Geography', icon: 'fa-map' },
    { id: 'activities', label: 'Activities', icon: 'fa-running' },
    { id: 'attractions', label: 'Attractions', icon: 'fa-camera' },
    { id: 'reach', label: 'How to Reach', icon: 'fa-map-signs' },
  ];

  return (
    <div className="item-page-container bg-[#fcfaf8]">
      {/* Progress Bar */}
      <motion.div
        style={{
          scaleX,
          height: '4px',
          background: '#ff5722',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10000,
        }}
      />

      {/* ❤️ FAVORITE BUTTON (YOUR DESIGN) */}
      <div className="fav-single-btn">
        <button
          onClick={toggleFav}
          className={`glass-heart-btn ${isSaved ? 'active' : ''}`}
        >
          <i className={`fas fa-heart ${isSaved ? 'text-danger' : 'text-white'}`}></i>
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
        <div className="row justify-content-center">

          {/* Sidebar */}
          <aside className="col-lg-2 d-none d-lg-block">
            <div className="sticky-top" style={{ top: '100px' }}>
              <nav className="bg-white p-3 rounded-4 shadow-sm border">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className="nav-link-item mb-2"
                    style={{
                      color: activeSection === link.id ? data.color : '#666',
                      borderLeft: activeSection === link.id
                        ? `4px solid ${data.color}`
                        : '4px solid transparent',
                    }}
                  >
                    <i className={`fas ${link.icon} me-2`}></i>
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="col-lg-9">

            <div id="overview" className='mb-5'><Overview content={data.overview} color={data.color} /></div>
            <div id="highlights" className='mb-5'><Highlights highlights={data.highlights} color={data.color} /></div>
            <div id="geography" className='mb-5'><Geography content={data.geography} coordinates={data.coordinates} color={data.color} /></div>
            <div id="activities" className='mb-5'><Activities activities={data.activities} color={data.color} category={category} /></div>

            <div id="attractions" className='mb-5'>
              <Attractions items={data.attractions} color={data.color} category={category} />
              {data.marineLife && <MarineLife content={data.marineLife} color={data.color} />}
            </div>

            <div id="reach" className='mb-5'><HowToReach transport={data.howToReach} color={data.color} /></div>

          </div>
        </div>
      </div>

      {/* ✅ YOUR CSS FIXED */}
      <style jsx global>{`
        .nav-link-item {
          display: flex;
          align-items: center;
          padding: 12px;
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
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .glass-heart-btn.active {
          background: #fff;
        }

        div[id] {
          scroll-margin-top: 100px;
        }
      `}</style>
    </div>
  );
}