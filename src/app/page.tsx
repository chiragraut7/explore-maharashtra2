import type { Metadata } from 'next';
import { getCategoryItems } from '@/lib/travelData';
import { CATEGORIES, SITE_URL } from '@/lib/site';
import Home from './HomeClient';
export const metadata: Metadata = {
  title: { absolute: 'Explore Maharashtra | Heritage & Travel Guide' },
  description: 'Plan your Maharashtra trip with guides to hill stations, Konkan beaches, historic forts, wildlife, pilgrimage sites and cultural traditions.',
  alternates: { canonical: SITE_URL },
};
export default async function Page() {
  const entries = await Promise.all(CATEGORIES.map(async category => [category, await getCategoryItems(category)] as const));
  const aliases: Record<string, string> = { hills: 'hill-stations', nature: 'wildlife' };
  const categoryData = Object.fromEntries(entries.map(([category, items]) => [aliases[category] || category, { count: items.length }]));
  const collections = Object.fromEntries(entries.map(([category, items]) => [category, items.slice(0, 5)]));
  return <Home categoryData={categoryData} collections={collections} />;
}
