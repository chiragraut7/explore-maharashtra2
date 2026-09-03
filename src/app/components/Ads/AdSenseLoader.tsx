// src/app/components/Ads/AdSenseLoader.tsx
// ✅ FIX: Replaced useEffect script injection with Next.js <Script> component
// Benefits:
//   1. No "use client" needed — renders server-side
//   2. strategy="afterInteractive" = same timing as your old useEffect, but handled by Next.js
//   3. Next.js deduplicates the script automatically — no need for the existingScript check
//   4. AdSense crawler (Mediapartners-Google) can now see the script tag in the HTML source

import Script from 'next/script';

const PUBLISHER_ID = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID || 'ca-pub-9512553309798745';

export default function AdSenseLoader() {
  return (
    <Script
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUBLISHER_ID}`}
      strategy="afterInteractive"
      crossOrigin="anonymous"
    />
  );
}
