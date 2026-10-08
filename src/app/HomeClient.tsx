"use client";

import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import type { Item } from "./types";
import { useLanguage } from "./components/context/LanguageContext";
import Translator from "./components/commonComponents/Translator";

const InteractiveMap = dynamic(() => import("./components/InteractiveMap"), {
  ssr: false,
  loading: () => <div className="atlas-loading" role="status">Loading your Maharashtra map…</div>,
});
const interests = [
  { id: "beaches", title: "Coastal escapes", subtitle: "A little closer to the sea", link: "/beaches", image: "beaches.jpg", icon: "fa-umbrella-beach" },
  { id: "hill-stations", title: "Into the hills", subtitle: "Take the scenic route", link: "/hills", image: "hill_stations.jpg", icon: "fa-mountain-sun" },
  { id: "forts", title: "Stories in stone", subtitle: "Walk through history", link: "/forts", image: "forts.jpg", icon: "fa-chess-rook" },
  { id: "wildlife", title: "The wild side", subtitle: "Find your quieter world", link: "/nature", image: "wildlife_nature.jpg", icon: "fa-paw" },
  { id: "religious", title: "Sacred journeys", subtitle: "Places that move you", link: "/religious", image: "religious_places.jpg", icon: "fa-gopuram" },
  { id: "culture", title: "Living traditions", subtitle: "Meet Maharashtra’s soul", link: "/culture", image: "cultural_unique.jpg", icon: "fa-masks-theater" },
];
const collectionNames: Record<string, string> = {
  beaches: "Beaches", hills: "Hill stations", forts: "Forts",
  nature: "Nature", religious: "Sacred places", culture: "Culture",
};

export default function Home({ categoryData = {}, collections = {} }: {
  categoryData?: Record<string, { count: number }>;
  collections?: Record<string, Item[]>;
}) {
  const { language } = useLanguage();
  const [selectedCollection, setSelectedCollection] = useState("beaches");
  const selectedInterest = interests.find(interest => interest.link === `/${selectedCollection}`)!;
  const featuredItems = (collections[selectedCollection] || []).slice(0, 3);
  const total = Object.values(categoryData).reduce((sum, item) => sum + item.count, 0);
  const t = (text: string) => <Translator text={text} targetLang={language} />;

  return <div className="discovery-home">
    <header className="discovery-hero">
      <Image src="/assets/images/maharashtra-hero.jpg" alt="Maharashtra’s mountain landscape and historic architecture" fill priority sizes="100vw" className="discovery-hero-image" />
      <div className="discovery-hero-shade" />
      <div className="container discovery-hero-content">
        <p className="discovery-eyebrow"><span />{t("Many worlds. One Maharashtra.")}</p>
        <h1>{t("A place for your")}<br /><em>{t("next great story.")}</em></h1>
        <p className="discovery-hero-copy">{t("Misty Sahyadri mornings. Unhurried Konkan afternoons. Forts with a thousand stories. Discover the Maharashtra that stays with you.")}</p>
        <div className="discovery-actions">
          <a className="discovery-button" href="#discover">{t("Find your escape")}<span aria-hidden="true">↗</span></a>
          <a className="discovery-button discovery-button-ghost" href="#explore-map"><i className="fas fa-map" aria-hidden="true" />{t("Explore the map")}</a>
        </div>
      </div>
      <div className="discovery-hero-bottom container"><span>{t("Explore Maharashtra • India")}</span><a href="#discover">{t("A little curiosity goes a long way")} <span aria-hidden="true">↓</span></a></div>
    </header>
    <div className="discovery-intro-strip"><div className="container">
      <p><strong>{total || "Six collections of"}</strong> {t("guides to get you going")}</p>
      <span>{t("Coastlines & mountain trails")}</span><span>{t("Heritage & living traditions")}</span><span>{t("Your next adventure starts here")}</span>
    </div></div>
    <section className="container discovery-section" id="discover" aria-labelledby="discover-title">
      <div className="discovery-section-heading"><div><p className="site-eyebrow">{t("Follow your curiosity")}</p><h2 id="discover-title">{t("What’s your kind of escape?")}</h2></div><p>{t("From salt in the air to clouds at your feet, find a journey that feels like you.")}</p></div>
      <div className="discovery-interest-grid">
        {interests.map((interest, index) => <Link href={interest.link} className="discovery-interest" key={interest.id}>
          <Image src={`/assets/images/${interest.image}`} alt="" fill sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw" />
          <div className="discovery-interest-shade" />
          <span className="discovery-interest-number">0{index + 1} / <i className={`fas ${interest.icon}`} aria-hidden="true" /></span>
          <span className="discovery-interest-count">{categoryData[interest.id]?.count || 0} {t("guides")}</span>
          <div className="discovery-interest-copy"><p>{t(interest.subtitle)}</p><h3>{t(interest.title)}</h3></div>
          <span className="discovery-interest-arrow" aria-hidden="true">↗</span>
        </Link>)}
      </div>
    </section>
    <section className="container discovery-section" aria-labelledby="video-title">
      <div className="discovery-section-heading"><div><p className="site-eyebrow">{t("Watch and explore")}</p><h2 id="video-title">{t("See Maharashtra in motion.")}</h2></div></div>
      <div className="discovery-video-frame">
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/embed/I2-pvTJ-FqA?si=ax9wI6wnzWQV0Z0w"
          title="Explore Maharashtra — featured YouTube video"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </section>
    <section className="container discovery-story" aria-labelledby="story-title">
      <div className="discovery-story-image"><Image src="/assets/images/hillsHomeImg.jpg" alt="Green hills of the Sahyadris" fill sizes="(max-width: 767px) 100vw, 50vw" /><span>{t("The Sahyadris, Maharashtra")}</span></div>
      <div className="discovery-story-copy"><p className="site-eyebrow">{t("A change of scenery")}</p><h2 id="story-title">{t("Less rush.")}<br /><em>{t("More wonder.")}</em></h2><p>{t("You don’t always need to go far to feel a world away. Follow a winding hill road, linger in a coastal village, or see a familiar place with fresh eyes.")}</p><Link href="/hills" className="discovery-text-link">{t("Discover the hill country")} <span aria-hidden="true">↗</span></Link></div>
    </section>
    <section className="container discovery-section discovery-atlas" id="explore-map" aria-labelledby="atlas-title">
      <div className="discovery-section-heading"><div><p className="site-eyebrow">{t("Let the map inspire you")}</p><h2 id="atlas-title">{t("Your next stop, somewhere here.")}</h2></div><p>{t("Explore destinations across Maharashtra and find the places you’d love to connect.")}</p></div>
      <div className="discovery-map-frame"><InteractiveMap /></div>
    </section>
    <section className="container discovery-featured" aria-labelledby="featured-title">
      <div className="discovery-section-heading">
        <div><p className="site-eyebrow">{t("A few places to begin")}</p><h2 id="featured-title">{t("Find a place that calls to you.")}</h2></div>
        <Link className="discovery-text-link" href={`/${selectedCollection}`}>{t(`View all ${collectionNames[selectedCollection].toLowerCase()}`)} <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="discovery-collection-filters" role="group" aria-label="Choose a destination collection">
        {interests.map(interest => {
          const category = interest.link.slice(1);
          return <button key={category} type="button" aria-pressed={selectedCollection === category} aria-controls="featured-destinations" onClick={() => setSelectedCollection(category)}>
            <i className={`fas ${interest.icon}`} aria-hidden="true" />{t(collectionNames[category])}
          </button>;
        })}
      </div>
      <div id="featured-destinations" className="discovery-destination-grid" aria-live="polite" aria-atomic="true">
        {featuredItems.map(item => <Link className="discovery-destination" href={`/${selectedCollection}/${item.urlId || item.id}`} key={`${selectedCollection}-${item.id}`}>
          <div className="discovery-destination-image"><Image src={item.bannerImage || `/assets/images/${selectedInterest.image}`} alt={item.title || item.name || collectionNames[selectedCollection]} fill sizes="(max-width: 767px) 100vw, 33vw" onError={event => { event.currentTarget.srcset = ""; event.currentTarget.src = `/assets/images/${selectedInterest.image}`; }} /></div>
          <div className="discovery-destination-copy"><span className="site-eyebrow">{t(collectionNames[selectedCollection])}</span><h3>{t(item.title || item.name || "Explore this destination")}</h3>{item.subtitle && <p>{t(item.subtitle)}</p>}<span className="discovery-destination-link">{t("Read the guide")} <span aria-hidden="true">↗</span></span></div>
        </Link>)}
        {featuredItems.length === 0 && <p>{t("Explore the full collection to find your next destination.")}</p>}
      </div>
    </section>
    <section className="container discovery-food" aria-labelledby="food-title"><div><p className="site-eyebrow">{t("One more way to explore")}</p><h2 id="food-title">{t("Taste the stories of Maharashtra.")}</h2><p>{t("Discover regional dishes, familiar comforts, and the traditions behind every plate.")}</p><Link href="/cuisine" className="discovery-button">{t("Step into the heritage kitchen")} <span aria-hidden="true">↗</span></Link></div><span className="discovery-food-icon" aria-hidden="true"><i className="fas fa-utensils" /></span></section>
  </div>;
}
