import { notFound } from "next/navigation";
// src/app/[category]/page.tsx
// ✅ FIX: Converted from 'use client' + useEffect fetch → Server Component with generateStaticParams
// This makes Google crawl real content instead of an empty shell.

import { Metadata } from 'next';
import CategoryPageClient from './CategoryPageClient';
import { getCategoryItems } from '@/lib/travelData';
import YouTubeVideoSection from '../components/YouTubeVideoSection';
import { CATEGORY_VIDEOS, CATEGORY_VIDEO_SUBTITLE } from '@/lib/categoryVideos';

const VALID_CATEGORIES = ['forts', 'beaches', 'hills', 'nature', 'religious', 'culture'];
const BASE_URL = 'https://www.goexploremaharashtra.in';

// ✅ FIX 1: Pre-build all 6 category pages at deploy time
export async function generateStaticParams() {
  return VALID_CATEGORIES.map((category) => ({ category }));
}

// ✅ FIX 3: Dynamic metadata per category (was already in layout.tsx — keeping it here too for clarity)
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  if (!VALID_CATEGORIES.includes(category)) notFound();
  const title = category.charAt(0).toUpperCase() + category.slice(1);

  const descriptions: Record<string, string> = {
    forts: `Explore ${25}+ historic forts of Maharashtra — from the capital Raigad to the unconquered sea fort Murud-Janjira. Trekking guides, history, and travel tips.`,
    beaches: `Discover Maharashtra's best beaches along the 720km Konkan coast — Tarkarli, Alibaug, Ganpatipule and more. Water sports, travel guides, and local tips.`,
    hills: `Plan your Maharashtra hill station trip — Mahabaleshwar, Lonavala, Matheran, and more. Weather, trekking routes, and best time to visit.`,
    nature: `Explore Maharashtra's wildlife sanctuaries, national parks, and waterfalls — Tadoba, Bhimashankar, Kaas Plateau, and more.`,
    religious: `Visit Maharashtra's sacred temples and pilgrimage sites — Shirdi, Ashtavinayak, Jyotirlingas, Pandharpur, and more.`,
    culture: `Experience Maharashtra's vibrant culture — Lavani, Ganesh Chaturthi, Warli Art, Tamasha, and other unique traditions.`,
  };

  return {
    title: `${title} of Maharashtra | Ultimate Heritage & Travel Guide`,
    description: descriptions[category] || `Explore the best ${category} across Maharashtra.`,
    alternates: {
      canonical: `https://www.goexploremaharashtra.in/${category}`,
    },
    openGraph: {
      title: `${title} - GoExploreMaharashtra`,
      description: descriptions[category] || `Hand-crafted guides for ${category} in Maharashtra.`,
      url: `https://www.goexploremaharashtra.in/${category}`,
      siteName: 'GoExploreMaharashtra',
      images: [
        {
          url: `/assets/images/bannerImages/${category === 'beaches' ? 'beahces' : category}.jpg`,
          width: 1200,
          height: 630,
          alt: `${title} of Maharashtra`,
        },
      ],
      type: 'website',
    },
  };
}

// ✅ FIX 4: Server component passes pre-fetched data to client component
// Google now sees all items in the initial HTML response
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!VALID_CATEGORIES.includes(category)) notFound();
  const items = await getCategoryItems(category);

  const video = CATEGORY_VIDEOS[category];
  return <CategoryPageClient key={category} category={category} initialItems={items}
    videoSection={video ? <YouTubeVideoSection {...video} subtitle={CATEGORY_VIDEO_SUBTITLE} /> : undefined} />;
}
