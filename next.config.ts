/** @type {import('next').NextConfig} */
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

// Resolve legacy numeric links before rendering. This also avoids duplicate
// Location headers from on-demand cached App Router redirect responses.
function destinationRedirects() {
  return ['forts', 'beaches', 'hills', 'nature', 'religious', 'culture'].flatMap(category => {
    const directory = path.join(process.cwd(), 'public', 'data', category);
    return readdirSync(directory).filter(file => file.endsWith('.json') && file !== 'index.json').flatMap(file => {
      const data = JSON.parse(readFileSync(path.join(directory, file), 'utf8'));
      const records = Array.isArray(data) ? data : [data];
      return records.filter(item => item.id && item.urlId && item.id !== item.urlId).map(item => ({
        source: `/${category}/${item.id}`, destination: `/${category}/${item.urlId}`, permanent: true,
      }));
    });
  });
}

// Duplicate guides merged on 2026-12-08: the same place had a guide in two categories.
// The kept guide absorbed any attractions the duplicate covered; old URLs redirect permanently.
const mergedDuplicateGuides: [string, string][] = [
  ['/nature/rajmachi-fort-and-nature-trail', '/forts/rajmachi-fort'],
  ['/nature/11', '/forts/rajmachi-fort'],
  ['/nature/matheran-hill-forest', '/hills/matheran'],
  ['/nature/23', '/hills/matheran'],
  ['/hills/bhandardara', '/nature/bhandardara'],
  ['/hills/06', '/nature/bhandardara'],
  ['/nature/amboli-ghat', '/hills/amboli-hill-station'],
  ['/nature/01', '/hills/amboli-hill-station'],
  ['/hills/dajipur-hill-station', '/nature/dajipur-wildlife-sanctuary'],
  ['/hills/11', '/nature/dajipur-wildlife-sanctuary'],
  ['/hills/kaas-plateau', '/nature/kaas-plateau'],
  ['/hills/13', '/nature/kaas-plateau'],
  ['/nature/chikhaldara', '/hills/chikhaldara-hill-station'],
  ['/nature/06', '/hills/chikhaldara-hill-station'],
  ['/nature/malshej-ghat', '/hills/malshej-ghat-hill-station'],
  ['/nature/07', '/hills/malshej-ghat-hill-station'],
  ['/hills/bhimashankar', '/nature/bhimashankar'],
  ['/hills/18', '/nature/bhimashankar'],
  ['/nature/tamhini-ghat', '/hills/tamhini-ghat'],
  ['/nature/04', '/hills/tamhini-ghat'],
];

const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
  {
    key: 'Content-Security-Policy',
    value: `
    default-src 'self';
    script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://pagead2.googlesyndication.com https://www.google-analytics.com https://tpc.googlesyndication.com https://ep2.adtrafficquality.google;
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com;
    img-src 'self' blob: data: https://tile.openstreetmap.org https://www.goexploremaharashtra.in https://*.googleapis.com https://*.gstatic.com https://pagead2.googlesyndication.com https://ad.doubleclick.net https://*.google-analytics.com https://ep1.adtrafficquality.google;
    font-src 'self' data: https://fonts.gstatic.com https://cdnjs.cloudflare.com;
    connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://api.open-meteo.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google;
    frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://www.googletagmanager.com https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com https://ep2.adtrafficquality.google;
    frame-ancestors 'self';
  `.replace(/\s{2,}/g, ' ').trim()
  }
];

const nextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https' as const, hostname: 'i.ytimg.com', pathname: '/vi/*/hqdefault.jpg', search: '' }],
  },
  async headers() {
    return [
      {
        // Apply security headers to all routes EXCEPT ads.txt and robots.txt
        source: '/((?!ads\\.txt|robots\\.txt).*)',
        headers: securityHeaders,
      },
      {
        // Specific headers for ads.txt to ensure Google can crawl it
        source: '/ads.txt',
        headers: [
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' },
          { key: 'Access-Control-Allow-Origin', value: '*' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'goexploremaharashtra.in' }],
        destination: 'https://www.goexploremaharashtra.in/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'goexploremaharashtra.com' }],
        destination: 'https://www.goexploremaharashtra.in/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.goexploremaharashtra.com' }],
        destination: 'https://www.goexploremaharashtra.in/:path*',
        permanent: true,
      },
      ...mergedDuplicateGuides.map(([source, destination]) => ({ source, destination, permanent: true })),
      ...destinationRedirects(),
    ];
  },
};

export default nextConfig;
