'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './YouTubeVideoSection.module.css';

export default function YouTubePlayer({ videoId, heading }: { videoId: string; heading: string }) {
  const [playing, setPlaying] = useState(false);
  const [thumbnailFailed, setThumbnailFailed] = useState(false);

  return <div className={styles.player}>
    {playing ? <iframe
      className={styles.iframe}
      src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
      title={`${heading} — Explore Maharashtra video`}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      ref={element => { element?.focus(); }}
    /> : <>
      {!thumbnailFailed && <Image
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt=""
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1199px) 90vw, 1140px"
        className={styles.thumbnail}
        onError={() => setThumbnailFailed(true)}
      />}
      <div className={styles.overlay} />
      <div className={styles.controls}>
        <button type="button" className={styles.play} aria-label={`Play ${heading} video`} onClick={() => setPlaying(true)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8 4v16l13-8Z" /></svg>
          <span>Play video</span>
        </button>
        {thumbnailFailed && <p className={styles.fallback}>Video preview unavailable. Select Play video to watch.</p>}
      </div>
    </>}
  </div>;
}
