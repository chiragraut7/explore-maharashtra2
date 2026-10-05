import { buildGuide } from '@/lib/guideContent';
import GuideArticle from '../../components/guides/GuideArticle';

// Legacy entry point: all rendering now uses the same conditional article model.
export default function ItemPage({ params, data }: { params: { category: string; id: string }; data: unknown }) {
  return <GuideArticle guide={buildGuide(data, params.category)} />;
}
