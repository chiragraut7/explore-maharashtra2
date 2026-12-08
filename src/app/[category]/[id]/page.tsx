import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getCategoryItems, getTravelItem } from '@/lib/travelData';
import { CATEGORIES, SITE_URL } from '@/lib/site';
import { buildGuide } from '@/lib/guideContent';
import { guideSchema } from '@/lib/guideSchema';
import GuideArticle from '../../components/guides/GuideArticle';

type Props = { params: Promise<{ category: string; id: string }> };
async function getGuide(category: string, id: string) {
  if (!(CATEGORIES as readonly string[]).includes(category)) notFound();
  const data = await getTravelItem(category, id);
  if (!data) notFound();
  return buildGuide(data, category);
}
export async function generateStaticParams() {
  const entries = await Promise.all(CATEGORIES.map(async category =>
    (await getCategoryItems(category)).map(item => ({ category, id: item.urlId || item.id }))));
  return entries.flat();
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, id } = await params;
  const guide = await getGuide(category, id);
  const url = `${SITE_URL}/${category}/${guide.slug}`;
  const description = (guide.sections.find(section => section.id === 'overview')?.paragraphs.join(' ') || guide.subtitle).slice(0, 160);
  return {
    title: `${guide.title}, Maharashtra`, description,
    alternates: { canonical: url },
    ...(guide.needsExpansion ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title: guide.title, description, url, type: 'article',
      ...(guide.image ? { images: [{ url: new URL(guide.image, SITE_URL).href, alt: guide.title }] } : {}),
      ...(guide.publishedAt ? { publishedTime: guide.publishedAt } : {}),
      ...(guide.updatedAt ? { modifiedTime: guide.updatedAt } : {}),
    },
  };
}
export default async function Page({ params }: Props) {
  const { category, id } = await params;
  const guide = await getGuide(category, id);
  if (id !== guide.slug) permanentRedirect(`/${category}/${guide.slug}`);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideSchema(guide)).replace(/</g, '\\u003c') }} />
    <GuideArticle guide={guide} />
  </>;
}
