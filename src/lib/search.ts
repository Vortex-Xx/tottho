import { Guide } from './types';
import { getCategoryText, getGuideText, Locale } from './i18n';

export interface SearchItem {
  title: string;
  slug: string;
  category: string;
  description: string;
}

export function buildSearchIndex(guides: Guide[], locale: Locale = 'en'): SearchItem[] {
  return guides.map(guide => ({
    title: getGuideText(guide, locale).title,
    slug: guide.slug,
    category: guide.category,
    description: `${getGuideText(guide, locale).description} ${getCategoryText(guide.category, locale).name}`
  }));
}
