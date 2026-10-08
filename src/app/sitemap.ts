import type { MetadataRoute } from 'next';
import { getCategoryItems } from '@/lib/travelData';
import { CATEGORIES, SITE_URL } from '@/lib/site';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const destinations = await Promise.all(CATEGORIES.map(async category => {
    const items = await getCategoryItems(category);
    return items.map(item => {
      const updated = item.updatedAt ? new Date(item.updatedAt) : undefined;
      return {
        url: `${SITE_URL}/${category}/${item.urlId || item.id}`,
        ...(updated && !Number.isNaN(updated.getTime()) ? { lastModified: updated } : {}),
      };
    });
  }));
  return [
    ...['', '/about', '/history', '/contact', '/editorial-policy', '/privacy-policy', '/terms', '/cuisine', ...CATEGORIES.map(c => `/${c}`)]
      .map(path => ({ url: `${SITE_URL}${path}` })),
    ...destinations.flat(),
  ];
}
