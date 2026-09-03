// src/app/components/commonComponents/Geography.tsx
// ✅ FIX: Replaced map-placeholder.jpg with real Google Maps embed
// Uses coordinates already present in every fort/beach/hill JSON file
// No API key needed for the basic embed URL

"use client";

import React from "react";
import SectionTitle from "./SectionTitle";
import { useLanguage } from "../context/LanguageContext";
import Translator from "../commonComponents/Translator";
import { motion } from "framer-motion";
import "leaflet/dist/leaflet.css";

interface DetailItem { icon?: string; label?: string; value?: string; }
interface Season { icon?: string; text?: string; }

interface GeographyContent {
  intro?: string | string[];
  details?: DetailItem[];
  climate?: {
    description?: string | string[];
    seasons?: Season[];
  };
  conclusion?: string | string[];
}

interface GeographyProps {
  content?: GeographyContent;
  coordinates?: { lat: number; lng: number };
  color?: string;
  title?: string; // ✅ Pass title for map aria-label
}

// ✅ FIX: Real Google Maps iframe using coordinates from your JSON data
function RealMap({ lat, lng, title }: { lat: number; lng: number; title?: string }) {
  const mapSrc = `https://www.google.com/maps?q=${lat},${lng}&z=14&output=embed`;

  return (
    <div
      className="rounded-4 overflow-hidden shadow-sm border"
      style={{ height: '320px', position: 'relative' }}
    >
      <iframe
        src={mapSrc}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={title ? `Map showing location of ${title}` : "Location map"}
        aria-label={title ? `Interactive map showing ${title} location` : "Location map"}
      />
      {/* ✅ "Open in Google Maps" link — useful for mobile users */}
      <a
        href={`https://www.google.com/maps?q=${lat},${lng}`}
        target="_blank"
        rel="noopener noreferrer"
        className="position-absolute"
        style={{
          bottom: '12px',
          right: '12px',
          background: '#fff',
          borderRadius: '8px',
          padding: '6px 12px',
          fontSize: '0.75rem',
          fontWeight: 700,
          color: '#1a73e8',
          textDecoration: 'none',
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
          zIndex: 10,
        }}
      >
        <i className="fas fa-external-link-alt me-1"></i>
        Open in Maps
      </a>
    </div>
  );
}

const Geography: React.FC<GeographyProps> = ({
  content,
  coordinates,
  color = "#E57717",
  title,
}) => {
  const { language } = useLanguage();

  const lat = coordinates?.lat;
  const lng = coordinates?.lng;

  const toStringArray = (value: string | string[] | undefined): string[] => {
    if (!value) return [];
    return Array.isArray(value) ? value : [value];
  };

  const introLines = toStringArray(content?.intro);
  const climateDesc = toStringArray(content?.climate?.description);
  const conclusionLines = toStringArray(content?.conclusion);

  return (
    <section id="geography" className="py-5">
      <div className="container">
        <SectionTitle title="Geography & Climate" subtitle="Location details and best time to visit" />

        <div className="row g-4 mt-3">
          {/* ✅ FIX: Real map instead of placeholder image */}
          <div className="col-lg-5">
            {lat && lng ? (
              <RealMap lat={lat} lng={lng} title={title} />
            ) : (
              // Fallback if no coordinates
              <div
                className="rounded-4 bg-light d-flex align-items-center justify-content-center border"
                style={{ height: '320px' }}
              >
                <div className="text-center text-muted">
                  <i className="fas fa-map-marker-alt fa-2x mb-2 d-block"></i>
                  <small>Location map not available</small>
                </div>
              </div>
            )}

            {/* Coordinates display */}
            {lat && lng && (
              <div className="mt-2 text-center">
                <small className="text-muted">
                  <i className="fas fa-crosshairs me-1"></i>
                  {lat.toFixed(4)}°N, {lng.toFixed(4)}°E
                </small>
              </div>
            )}
          </div>

          <div className="col-lg-7">
            {/* Intro */}
            {introLines.length > 0 && (
              <div className="mb-4">
                {introLines.map((line, i) => (
                  <p key={i} className="text-muted">
                    <Translator text={line} targetLang={language} />
                  </p>
                ))}
              </div>
            )}

            {/* Details grid */}
            {content?.details && content.details.length > 0 && (
              <div className="row g-3 mb-4">
                {content.details.map((detail, i) => (
                  <div key={i} className="col-6">
                    <div
                      className="p-3 rounded-3 h-100"
                      style={{ background: `${color}10`, borderLeft: `3px solid ${color}` }}
                    >
                      <div className="d-flex align-items-start gap-2">
                        {detail.icon && (
                          <i className={`${detail.icon} mt-1`} style={{ color, fontSize: '0.9rem', flexShrink: 0 }}></i>
                        )}
                        <div>
                          <div className="small text-muted fw-bold text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '1px' }}>
                            <Translator text={detail.label || ''} targetLang={language} />
                          </div>
                          <div className="fw-semibold small mt-1">
                            <Translator text={detail.value || ''} targetLang={language} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Climate */}
            {content?.climate && (
              <div className="p-4 rounded-4 bg-light border">
                <h6 className="fw-bold mb-3">
                  <i className="fas fa-cloud-sun me-2" style={{ color }}></i>
                  <Translator text="Best Time to Visit" targetLang={language} />
                </h6>
                {climateDesc.map((line, i) => (
                  <p key={i} className="text-muted small mb-3">
                    <Translator text={line} targetLang={language} />
                  </p>
                ))}
                {content.climate.seasons?.map((season, i) => (
                  <div key={i} className="d-flex align-items-start gap-2 mb-2">
                    {season.icon && <i className={`${season.icon} mt-1`} style={{ color, fontSize: '0.85rem', flexShrink: 0 }}></i>}
                    <small className="text-muted">
                      <Translator text={season.text || ''} targetLang={language} />
                    </small>
                  </div>
                ))}
              </div>
            )}

            {/* Conclusion */}
            {conclusionLines.length > 0 && (
              <div className="mt-4">
                {conclusionLines.map((line, i) => (
                  <p key={i} className="text-muted small fst-italic">
                    <Translator text={line} targetLang={language} />
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Geography;
