"use client";

import React from 'react';
import JournalIntro from '../components/commonComponents/JournalIntro';
import { motion } from 'framer-motion';
import Translator from '../components/commonComponents/Translator';
import { useLanguage } from '../components/context/LanguageContext';

export default function PrivacyPolicy() {
  const { language } = useLanguage();

  return (
    <div className="policy-journal info-page bg-[#fcfcfc] min-vh-100">
      
      <div className="container"><JournalIntro eyebrow={<Translator text="Your privacy, explained" targetLang={language} />} title={<Translator text="Privacy Policy" targetLang={language} />} description={<Translator text="Last Updated: October 1, 2026" targetLang={language} />} /></div>

      {/* --- CONTENT GRID --- */}
      <div className="container py-5" style={{ marginTop: '-60px' }}>
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <motion.div 
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-5 p-md-5 rounded-5 shadow-2xl border border-light position-relative z-2"
            >
              <div className="row">
                {/* Internal Navigation Sidebar */}
                <div className="col-lg-3 d-none d-lg-block border-end border-light">
                  <div className="sticky-top" style={{ top: '100px' }}>
                    <h6 className="text-uppercase ls-2 fw-bold text-muted small mb-4">On this page</h6>
                    <nav className="privacy-nav">
                      <ul className="list-unstyled">
                        <li className="mb-3"><a href="#intro" className="text-decoration-none text-slate-500 hover-primary small fw-bold">1. Introduction</a></li>
                        <li className="mb-3"><a href="#adsense" className="text-decoration-none text-slate-500 hover-primary small fw-bold">2. AdSense & Cookies</a></li>
                        <li className="mb-3"><a href="#data" className="text-decoration-none text-slate-500 hover-primary small fw-bold">3. Data Collection</a></li>
                        <li className="mb-3"><a href="#contact" className="text-decoration-none text-slate-500 hover-primary small fw-bold">4. Contact</a></li>
                      </ul>
                    </nav>
                  </div>
                </div>

                {/* Main Legal Content */}
                <div className="col-lg-9 ps-lg-5">
                  <article className="prose prose-lg">
                    
                    <section id="intro" className="mb-5">
                      <h3 className="fw-bold text-dark display-6 mb-4 mt-0">
                        <span className="text-info opacity-50 me-2">01.</span>
                        <Translator text="Introduction" targetLang={language} />
                      </h3>
                      <p className="text-slate-600 fs-5 lh-lg">
                        <Translator text="Welcome to GoExploreMaharashtra. We respect your privacy and are committed to protecting your personal data. This policy explains how we handle your information when you visit our website." targetLang={language} />
                      </p>
                    </section>

                    <section id="adsense" className="mb-5 p-5 bg-slate-50 rounded-4 border-start border-info border-5 shadow-sm">
                      <h3 className="fw-bold text-dark h4 mb-4">
                        <i className="fas fa-shield-alt text-info me-3"></i>
                        <Translator text="Google AdSense & Cookies" targetLang={language} />
                      </h3>
                      <p className="text-slate-600 mb-4">
                        <Translator text="We use Google AdSense technology to request ads when available. Google, as a third-party vendor, uses cookies to serve ads on our site. Google's use of advertising cookies enables it and its partners to serve ads to our users based on their visit to our site or other sites on the Internet." targetLang={language} />
                      </p>
                      <div className="d-flex align-items-center p-3 bg-white rounded-3 border border-light">
                        <i className="fas fa-external-link-alt text-info me-3"></i>
                        <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="fw-bold text-info text-decoration-none">
                          <Translator text="Manage your Google Ad Settings" targetLang={language} />
                        </a>
                      </div>
                    </section>

                    <section id="data" className="mb-5">
                      <h3 className="fw-bold text-dark display-6 mb-4">
                        <span className="text-info opacity-50 me-2">03.</span>
                        <Translator text="Information We Collect" targetLang={language} />
                      </h3>
                      <div className="row g-4">
                        <div className="col-md-6">
                          <div className="p-4 bg-light rounded-4 h-100">
                            <h5 className="fw-bold h6 text-uppercase ls-1">Log Data</h5>
                            <p className="small text-muted mb-0">IP address, browser type, and specific pages visited within our guide.</p>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="p-4 bg-light rounded-4 h-100">
                            <h5 className="fw-bold h6 text-uppercase ls-1">Contact Info</h5>
                            <p className="small text-muted mb-0">Name and email provided voluntarily through our communication channels.</p>
                          </div>
                        </div>
                      </div>
                    </section>

                    <section className="mb-5"><h3 className="fw-bold text-dark h4">Browser preferences and third-party services</h3><p>Saved destinations and your language preference are stored in your browser using local storage. You can remove them by clearing this website?s site data in your browser settings.</p><p>Maps may load content from Google Maps and OpenStreetMap. Weather information is requested from Open-Meteo. These services receive the information needed to respond to those requests, such as your IP address and the requested map area or coordinates.</p><p>We use Vercel Analytics and Speed Insights to understand site usage and performance. Google Analytics may also be enabled. Email enquiries contain the information you choose to send us.</p></section>
                    <section id="contact" className="mt-5 pt-5 border-top border-light">
                      <div className="d-flex align-items-center justify-content-between flex-wrap gap-4">
                        <div>
                          <h3 className="fw-bold text-dark mb-1">Have Questions?</h3>
                          <p className="text-muted">Contact us with questions about this privacy policy.</p>
                        </div>
                        <a href="mailto:info@goexploremaharashtra.in" className="btn btn-info btn-lg rounded-pill px-5 fw-bold text-white shadow-lg">
                          Email Support
                        </a>
                      </div>
                    </section>

                  </article>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .ls-2 { letter-spacing: 2px; }
        .ls-1 { letter-spacing: 1px; }
        .tracking-tight { letter-spacing: -4px; }
        .bg-slate-50 { background-color: #f8fafc; }
        .text-slate-500 { color: #64748b; }
        .text-slate-600 { color: #475569; }
        .hover-primary:hover { color: #0dcaf0 !important; }
        
        .shadow-2xl {
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
        }

        @media (max-width: 768px) {
          .tracking-tight { letter-spacing: -2px; }
          .display-1 { font-size: 3.5rem; }
        }
      `}</style>
    </div>
  );
}