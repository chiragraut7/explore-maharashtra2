"use client";
import Link from 'next/link';
import JournalIntro from '../components/commonComponents/JournalIntro';
import Translator from '../components/commonComponents/Translator';
import { useLanguage } from '../components/context/LanguageContext';

export default function ContactPage() {
  const { language } = useLanguage();
  const t = (text: string) => <Translator text={text} targetLang={language} />;
  return <div className="journal-page container contact-journal">
    <JournalIntro eyebrow={t('Let’s keep exploring')} title={<>{t('Good journeys start')}<br /><em>{t('with a conversation.')}</em></>} description={t('Have a question, a suggestion, or a detail we should update? We’d love to hear from you.')} image="/assets/images/beaches.jpg" imageAlt="Maharashtra’s Konkan coast" />
    <div className="contact-journal-grid">
      <section className="journal-panel contact-email"><span className="journal-icon"><i className="fas fa-envelope" aria-hidden="true" /></span><p className="site-eyebrow">{t('Get in touch')}</p><h2>{t('A direct line to us.')}</h2><p>{t('Email us with your questions, suggestions, or destination enquiries.')}</p><a className="contact-email-address" href="mailto:info@goexploremaharashtra.in">info@goexploremaharashtra.in</a><a className="discovery-button" href="mailto:info@goexploremaharashtra.in">{t('Send an email')} <span aria-hidden="true">↗</span></a><p className="contact-location"><i className="fas fa-location-dot" aria-hidden="true" /> {t('Maharashtra, India')}</p></section>
      <section className="contact-notes"><p className="site-eyebrow">{t('Make your message count')}</p><h2>{t('Help us make the guide better.')}</h2><p>{t('Explore Maharashtra is an informational travel website covering beaches, forts, hill stations, religious places, and cultural attractions.')}</p><div><h3>{t('Spotted something to update?')}</h3><p>{t('Include the page link, the detail that needs changing, and a dated source or observation. Please remove personal details from any documents you share.')}</p></div><div><h3>{t('Have an idea or a destination to share?')}</h3><p>{t('Tell us about the place and the information you think would help other travellers plan a visit.')}</p></div><Link href="/editorial-policy" className="discovery-text-link">{t('Read our editorial standards')} <span aria-hidden="true">↗</span></Link></section>
    </div>
  </div>;
}
