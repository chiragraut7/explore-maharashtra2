import { buildSection, hasSectionContent } from '@/lib/guideContent';
import { SectionContent } from '../guides/GuideArticle';

export default function HowToReach({ transport }: { transport?: unknown; color?: string; mainImage?: string }) {
  const section = buildSection('reach', 'Local Transit & Routes', transport);
  return hasSectionContent(section) ? <SectionContent section={section} /> : null;
}
