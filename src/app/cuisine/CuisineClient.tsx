"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import JournalIntro from '../components/commonComponents/JournalIntro';
import Translator from '../components/commonComponents/Translator';
import { useLanguage } from '../components/context/LanguageContext';

type Dish = {
  id: string; name: string; region: string; type: string; description: string; image: string;
  recipe?: { prepTime?: string; ingredients?: string[]; steps?: string[] };
};

export default function CuisineHeritagePage({ initialDishes }: { initialDishes: Dish[] }) {
  const { language } = useLanguage();
  const [activeDish, setActiveDish] = useState<Dish | null>(null);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const categories = ['All', ...new Set(initialDishes.map(dish => dish.type))];
  const filteredDishes = initialDishes.filter(dish => (filter === 'All' || dish.type === filter) && `${dish.name} ${dish.region} ${dish.description}`.toLowerCase().includes(query.trim().toLowerCase()));
  const t = (text: string) => <Translator text={text} targetLang={language} />;

  useEffect(() => {
    if (!activeDish || !dialogRef.current) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbar}px`;
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      openerRef.current?.focus({ preventScroll: true });
    };
  }, [activeDish]);

  return <div className="kitchen-page">
    <div className="container cuisine-journal-intro"><JournalIntro eyebrow={t('The flavours of Maharashtra')} title={<>{t('The heritage')}<br /><em>{t('kitchen.')}</em></>} description={t('Discover regional dishes, familiar comforts, and the stories and traditions behind every plate.')} image="/assets/images/bannerImages/heritage_banner.jpg" imageAlt="Maharashtrian culinary heritage" /></div>
    <section className="container kitchen-collection" aria-labelledby="kitchen-title">
      <div className="kitchen-heading"><div><p className="site-eyebrow">{t('A taste of somewhere')}</p><h2 id="kitchen-title">{t('What are you craving?')}</h2></div><label className="explorer-search"><i className="fas fa-search" aria-hidden="true" /><span className="visually-hidden">Search dishes or regions</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a dish or region…" /></label></div>
      <div className="kitchen-filters" role="group" aria-label="Filter dishes by type">{categories.map(category => <button type="button" key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{t(category)}</button>)}</div>
      <p className="kitchen-result-count" role="status">{filteredDishes.length} {t('dishes to discover')}</p>
      <div className="kitchen-grid">
        {filteredDishes.map(dish => <article className="kitchen-card" key={dish.id}>
          <div className="kitchen-card-image"><Image src={dish.image} alt={dish.name} fill sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw" /><span>{t(dish.type)}</span></div>
          <div className="kitchen-card-copy"><p className="site-eyebrow">{t(dish.region)}</p><h3>{t(dish.name)}</h3><p className="kitchen-description">{t(dish.description)}</p><div className="kitchen-card-footer"><span>{dish.recipe?.prepTime && <><i className="far fa-clock" aria-hidden="true" /> {dish.recipe.prepTime}</>}</span><button type="button" aria-haspopup="dialog" aria-label={`Explore ${dish.name} recipe`} onClick={event => { openerRef.current = event.currentTarget; setActiveDish(dish); }}>{t('Explore recipe')} <span aria-hidden="true">↗</span></button></div></div>
        </article>)}
      </div>
      {filteredDishes.length === 0 && <div className="empty-results"><h3>{t('No dishes found')}</h3><p>{t('Try another dish, region, or category.')}</p><button className="site-button" onClick={() => { setQuery(''); setFilter('All'); }}>{t('Show all dishes')}</button></div>}
    </section>
    {activeDish && <dialog ref={dialogRef} className="recipe-dialog" aria-labelledby="recipe-title" aria-describedby="recipe-description" onCancel={() => setActiveDish(null)} onClick={event => { if (event.target === event.currentTarget) { const bounds = event.currentTarget.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) setActiveDish(null); } }}>
      <div className="recipe-toolbar"><span><i className="fas fa-utensils" aria-hidden="true" /> {t('The heritage kitchen')}</span><button autoFocus type="button" aria-label="Close recipe" onClick={() => setActiveDish(null)}><span aria-hidden="true">×</span></button></div>
      <div className="recipe-scroll" data-lenis-prevent>
        <header className="recipe-intro"><div className="recipe-image"><Image src={activeDish.image} alt={activeDish.name} fill sizes="(max-width: 767px) 100vw, 430px" /></div><div className="recipe-intro-copy"><p className="site-eyebrow">{t(activeDish.region)}</p><h2 id="recipe-title">{t(activeDish.name)}</h2><p id="recipe-description">{t(activeDish.description)}</p><div className="recipe-tags"><span>{t(activeDish.type)}</span>{activeDish.recipe?.prepTime && <span><i className="far fa-clock" aria-hidden="true" /> {activeDish.recipe.prepTime}</span>}</div></div></header>
        <div className="recipe-body"><section className="recipe-ingredients" aria-labelledby="ingredients-title"><p className="site-eyebrow">{t('Gather your ingredients')}</p><h3 id="ingredients-title">{t('What you’ll need')}</h3><ul>{activeDish.recipe?.ingredients?.map((ingredient, index) => <li key={index}><span aria-hidden="true">✓</span>{t(ingredient)}</li>)}</ul>{!activeDish.recipe?.ingredients?.length && <p>{t('Ingredients are not listed for this dish yet.')}</p>}</section><section className="recipe-method" aria-labelledby="method-title"><p className="site-eyebrow">{t('Bring it to the table')}</p><h3 id="method-title">{t('Make it your own')}</h3><ol>{activeDish.recipe?.steps?.map((step, index) => <li key={index}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><p>{t(step)}</p></li>)}</ol>{!activeDish.recipe?.steps?.length && <p>{t('Preparation steps are not listed for this dish yet.')}</p>}</section></div>
        <footer className="recipe-footer"><span>{t('A little taste of Maharashtra, wherever you are.')}</span><button type="button" onClick={() => setActiveDish(null)}>{t('Back to the kitchen')} <span aria-hidden="true">↗</span></button></footer>
      </div>
    </dialog>}
  </div>;
}
