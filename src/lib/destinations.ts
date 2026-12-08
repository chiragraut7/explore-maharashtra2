import { getCategoryItems } from './travelData';
import { CATEGORIES } from './site';
import { cleanText } from './guideContent';
import type { Point } from './distance';

export interface MappedDestination extends Point { category: string; slug: string; title: string; }

/** Every guide with a usable map pin. Culture guides describe traditions, not single places, and are excluded. */
export async function getMappedDestinations(): Promise<MappedDestination[]> {
  const lists = await Promise.all(CATEGORIES.filter(category => category !== 'culture').map(async category =>
    (await getCategoryItems(category)).flatMap(item => {
      const lat = item?.coordinates?.lat;
      const lng = item?.coordinates?.lng;
      const title = cleanText(item?.title);
      const slug = cleanText(item?.urlId) || cleanText(item?.id);
      if (!title || !slug || typeof lat !== 'number' || typeof lng !== 'number' || !Number.isFinite(lat) || !Number.isFinite(lng)) return [];
      return [{ category, slug, title, lat, lng }];
    })));
  return lists.flat();
}
