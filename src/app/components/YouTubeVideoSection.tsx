import YouTubePlayer from './YouTubePlayer';
import styles from './YouTubeVideoSection.module.css';

export default function YouTubeVideoSection({ videoId, heading, subtitle }: {
  videoId: string;
  heading: string;
  subtitle: string;
}) {
  return <section className={styles.section} aria-labelledby={`video-${videoId}`} lang="en">
    <h2 id={`video-${videoId}`} className={styles.heading}>{heading}</h2>
    <p className={styles.subtitle}>{subtitle}</p>
    <YouTubePlayer key={videoId} videoId={videoId} heading={heading} />
    <a className={styles.watchLink} href={`https://youtu.be/${videoId}`} target="_blank" rel="noopener noreferrer">
      Watch on YouTube<span className="visually-hidden"> (opens in a new tab)</span>
      <span aria-hidden="true"> ↗</span>
    </a>
  </section>;
}
