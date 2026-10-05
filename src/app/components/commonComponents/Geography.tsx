import { buildSection, hasSectionContent } from '@/lib/guideContent';
import { SectionContent } from '../guides/GuideArticle';
export default function Geography({ content, title }: { content?: unknown; coordinates?: { lat: number; lng: number }; color?: string; title?: string }) {
  const section = buildSection('geography', title || 'Location & landscape', content);
  return hasSectionContent(section) ? <SectionContent section={section} /> : null;
}
