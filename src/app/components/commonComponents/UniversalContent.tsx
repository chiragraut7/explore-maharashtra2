import { buildSection, hasSectionContent, cleanText, record } from '@/lib/guideContent';
import { SectionContent } from '../guides/GuideArticle';

// Backwards-compatible renderer; no stock image or empty feature panel.
export default function UniversalContent({ content }: { content?: unknown; color?: string }) {
  const section = buildSection('context', cleanText(record(content).title) || 'Context', content);
  return hasSectionContent(section) ? <SectionContent section={section} /> : null;
}
