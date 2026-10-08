import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { SITE_URL } from '@/lib/site';
import HistoryDetails from './HistoryDetails';
import styles from './history.module.css';
import type { ModalData } from '@/type/types';
import ancient from '../../../public/data/modals/ancient.json';
import yadava from '../../../public/data/modals/yadava.json';
import maratha from '../../../public/data/modals/maratha.json';
import british from '../../../public/data/modals/british.json';
import independence from '../../../public/data/modals/independence.json';
import formation from '../../../public/data/modals/formation.json';
import industrial from '../../../public/data/modals/industrial.json';
import tourism from '../../../public/data/modals/tourism.json';

export const metadata: Metadata = {
  title: 'History of Maharashtra | A Heritage Timeline',
  description: 'Explore selected milestones in Maharashtra’s history, from Ajanta and Ellora to Chhatrapati Shivaji Maharaj and the formation of the state in 1960.',
  alternates: { canonical: `${SITE_URL}/history` },
};

const chapters = [ancient, yadava, maratha, british, independence, formation, industrial, tourism] as ModalData[];

export default function HistoryPage() {
  return <article className={styles.page}>
    <header className={styles.pageHero}>
      <Image src="/assets/images/bannerImages/forts.jpg" alt="Fort landscape in Maharashtra" fill priority sizes="100vw" />
      <div className={styles.heroCopy}><span className={styles.kicker}>THE MAHARASHTRA ARCHIVE / 01</span>
        <h1>A land of stories.<br /><em>A legacy through time.</em></h1>
        <p>Explore Maharashtra?s history, one chapter at a time. From ancient caves to the making of a modern state.</p>
        <a href="#history-timeline" className={styles.heroButton}>Explore the timeline <span aria-hidden="true">?</span></a>
      </div>
      <span className={styles.heroNote}>MAHARASHTRA, INDIA ? HISTORY & HERITAGE</span>
    </header>
    <div className={styles.pageBody}>
      <div className={styles.timelineIntro}><div><span className={styles.kicker}>PAST TO PRESENT</span><h2>Eight chapters.<br />One unfolding story.</h2></div><p>Follow selected moments in the region?s history. Open a chapter to discover the people, places, and ideas behind it.</p></div>
      <HistoryDetails chapters={chapters} />
      <section className={styles.explore}><span className={styles.kicker}>TAKE THE STORY FURTHER</span><h2>Walk through the places<br />that shaped the past.</h2><div><Link href="/forts">Explore forts ?</Link><Link href="/culture">Discover culture ?</Link><Link href="/religious">Visit sacred places ?</Link></div></section>
      <nav className={styles.editorialLinks} aria-label="History feedback and editorial policy"><Link href="/contact">Suggest a correction</Link><span aria-hidden="true">?</span><Link href="/editorial-policy">Our editorial standards</Link></nav>
    </div>
  </article>;
}
