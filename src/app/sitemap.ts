import type { MetadataRoute } from 'next';
import { getCategoryItems } from '@/lib/travelData';
import { CATEGORIES, SITE_URL } from '@/lib/site';
import { CITIES } from '@/lib/distance';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const destinations = await Promise.all(CATEGORIES.map(async category => {
    const items = await getCategoryItems(category);
    return items.filter(item => item.needsExpansion !== true).map(item => {
      const updated = item.updatedAt ? new Date(item.updatedAt) : undefined;
      return {
        url: `${SITE_URL}/${category}/${item.urlId || item.id}`,
        ...(updated && !Number.isNaN(updated.getTime()) ? { lastModified: updated } : {}),
      };
    });
  }));
  return [
    ...['', '/about', '/history', '/contact', '/editorial-policy', '/privacy-policy', '/terms', '/cuisine', '/distances', ...CITIES.map(city => `/distances/${city.id}`), ...CATEGORIES.map(c => `/${c}`)]
      .map(path => ({ url: `${SITE_URL}${path}` })),
    ...destinations.flat(),
  ];
}
