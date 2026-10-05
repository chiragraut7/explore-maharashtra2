import type { Guide } from './guideContent';
import { CATEGORY_LABELS } from './guideContent';
import { safeUrl } from './guideContent';
import { getAuthor } from './authors';
import { SITE_URL } from './site';

export function guideSchema(guide: Guide) {
  const url = `${SITE_URL}/${guide.category}/${guide.slug}`;
  const author = getAuthor(guide.authorId);
  const attraction = guide.category !== 'culture' ? {
    '@type': 'TouristAttraction', '@id': `${url}#attraction`, name: guide.title, url,
    ...(guide.coordinates ? { geo: { '@type': 'GeoCoordinates', latitude: guide.coordinates.lat, longitude: guide.coordinates.lng } } : {}),
  } : undefined;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article', '@id': `${url}#article`, headline: guide.title,
        mainEntityOfPage: url, inLanguage: 'en',
        description: guide.sections.find(section => section.id === 'overview')?.paragraphs[0],
        ...(guide.image ? { image: new URL(guide.image, SITE_URL).href } : {}),
        ...(guide.publishedAt ? { datePublished: guide.publishedAt } : {}),
        ...(guide.updatedAt ? { dateModified: guide.updatedAt } : {}),
        ...(author ? { author: {
          '@type': 'Person', '@id': `${SITE_URL}/about#author-${author.id}`, name: author.name,
          url: `${SITE_URL}/about#author-${author.id}`, description: author.biography,
          ...(author.role ? { jobTitle: author.role } : {}),
          ...(author.socialLinks?.length ? { sameAs: author.socialLinks.map(link => safeUrl(link.url)).filter(url => /^https?:/.test(url)) } : {}),
        } } : {}),
        publisher: { '@type': 'Organization', name: 'Explore Maharashtra', url: `${SITE_URL}/about#publisher` },
        articleSection: guide.sections.map(section => section.title),
        ...(guide.sources.length ? { citation: guide.sources.map(source => source.url) } : {}),
        ...(attraction ? { about: { '@id': attraction['@id'] } } : {}),
      },
      {
        '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: CATEGORY_LABELS[guide.category], item: `${SITE_URL}/${guide.category}` },
          { '@type': 'ListItem', position: 3, name: guide.title, item: url },
        ],
      },
      ...(attraction ? [attraction] : []),
    ],
  };
}
