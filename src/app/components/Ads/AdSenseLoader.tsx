"use client";
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { CATEGORIES, PUBLISHER_ID } from '@/lib/site';
export default function AdSenseLoader() {
  const pathname = usePathname();
  const parts = pathname.split('/').filter(Boolean);
  const isGuide = parts.length <= 2 && (CATEGORIES as readonly string[]).includes(parts[0]);
  if (pathname !== '/' && pathname !== '/cuisine' && !isGuide) return null;
  return <Script src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUBLISHER_ID}`}
    strategy="afterInteractive" crossOrigin="anonymous" />;
}
