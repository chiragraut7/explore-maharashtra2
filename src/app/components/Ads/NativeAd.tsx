"use client";
import { useEffect, useRef, useState } from 'react';
import { PUBLISHER_ID } from '@/lib/site';
export default function NativeAd({ slot }: { slot: string }) {
  const element = useRef<HTMLModElement>(null);
  const [unfilled, setUnfilled] = useState(false);
  useEffect(() => {
    const ad = element.current;
    if (!ad) return;
    setUnfilled(false);
    const observer = new MutationObserver(() => {
      setUnfilled(ad.getAttribute('data-ad-status') === 'unfilled');
    });
    observer.observe(ad, { attributes: true, attributeFilter: ['data-ad-status'] });
    const resize = new ResizeObserver(() => {
      if (ad.offsetWidth === 0 || ad.dataset.requested || ad.dataset.adsbygoogleStatus) return;
      try {
        const adsWindow = window as typeof window & { adsbygoogle?: object[] };
        (adsWindow.adsbygoogle = adsWindow.adsbygoogle || []).push({});
        ad.dataset.requested = 'true';
      } catch (error) { console.error('AdSense request failed:', error); }
    });
    resize.observe(ad);
    return () => { observer.disconnect(); resize.disconnect(); };
  }, [slot]);
  return <aside className="site-ad" aria-label="Advertisements" hidden={unfilled}>
    <p className="site-ad-label">Advertisements</p>
    <ins key={slot} ref={element} className="adsbygoogle" style={{ display: 'block', textAlign: 'center' }}
      data-ad-layout="in-article" data-ad-format="fluid" data-ad-client={PUBLISHER_ID} data-ad-slot={slot} />
  </aside>;
}
