// src/app/[category]/[id]/page.tsx
// ✅ Already a server component — good!
// FIXES APPLIED:
//   1. Richer generateMetadata (description uses full overview text, not just first paragraph)
//   2. Added OpenGraph image from bannerImage
//   3. Added JSON-LD structured data for TouristAttraction schema
//   4. generateStaticParams to pre-build all destination pages at deploy time

import type { Metadata } from "next";
import Script from "next/script";
import ItemPageClient from "./ItemPageClient";
import { getCategoryItems, getTravelItem } from "@/lib/travelData";

const BASE_URL = "https://www.goexploremaharashtra.in";
const VALID_CATEGORIES = ['forts', 'beaches', 'hills', 'nature', 'religious', 'culture'];

type Props = {
  params: Promise<{
    category: string;
    id: string;
  }>;
};

// ✅ FIX: Pre-build every destination page at deploy time
// This is the single biggest performance + SEO win
export async function generateStaticParams() {
  const allParams: { category: string; id: string }[] = [];

  for (const category of VALID_CATEGORIES) {
    const items = await getCategoryItems(category);
    items.forEach((item: any) => {
      allParams.push({ category, id: item.urlId || item.id });
    });
  }

  return allParams;
}

// ✅ Shared data fetcher (same as before, kept for reuse)
async function getData(category: string, id: string) {
  return getTravelItem(category, id);
}

// ✅ FIX: Much richer metadata for AdSense "low value content" fix
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, id } = await params;
  const data = await getData(category, id);

  const name = data?.title || id?.replace(/-/g, " ") || "Explore Maharashtra";

  // Use multiple overview paragraphs for a richer description
  const overviewText = Array.isArray(data?.overview)
    ? data.overview.join(" ")
    : data?.overview || "";
  const description = overviewText.slice(0, 160) ||
    `Complete travel guide for ${name}, Maharashtra. History, activities, how to reach, and visitor tips.`;

  const bannerImage = data?.bannerImage
    ? `${BASE_URL}${data.bannerImage}`
    : `${BASE_URL}/assets/images/bannerImages/forts.jpg`;

  return {
    title: `${name}, Maharashtra | Explore Maharashtra`,
    description,
    alternates: {
      canonical: `${BASE_URL}/${category}/${id}`,
    },
    openGraph: {
      title: `${name} — Complete Travel Guide`,
      description,
      url: `${BASE_URL}/${category}/${id}`,
      siteName: "GoExploreMaharashtra",
      images: [{ url: bannerImage, width: 1200, height: 630, alt: name }],
      type: "article",
    },
    // ✅ FIX: Keywords help AdSense match relevant ads
    keywords: [
      name,
      `${name} Maharashtra`,
      `${name} travel guide`,
      `${name} how to reach`,
      `${name} history`,
      "Maharashtra tourism",
      category,
    ].filter(Boolean),
  };
}

// ✅ FIX: JSON-LD structured data for Google rich results
function generateStructuredData(data: any, category: string, id: string) {
  if (!data) return null;

  return {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    "name": data.title,
    "description": Array.isArray(data.overview) ? data.overview[0] : data.overview,
    "url": `${BASE_URL}/${category}/${id}`,
    "image": data.bannerImage ? `${BASE_URL}${data.bannerImage}` : undefined,
    "geo": data.coordinates ? {
      "@type": "GeoCoordinates",
      "latitude": data.coordinates.lat,
      "longitude": data.coordinates.lng,
    } : undefined,
    "address": {
      "@type": "PostalAddress",
      "addressRegion": "Maharashtra",
      "addressCountry": "IN",
    },
    "touristType": category,
    // Activities as amenity features
    "amenityFeature": data.activities?.map((a: any) => ({
      "@type": "LocationFeatureSpecification",
      "name": a.title,
      "description": a.description,
    })),
  };
}

export default async function Page({ params }: Props) {
  const { category, id } = await params;
  const data = await getData(category, id);
  const structuredData = generateStructuredData(data, category, id);

  return (
    <>
      {/* ✅ FIX: JSON-LD for Google rich results — helps AdSense understand page topic */}
      {structuredData && (
        <Script
          id={`structured-data-${id}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}
      <ItemPageClient params={{ category, id }} data={data} />
    </>
  );
}
