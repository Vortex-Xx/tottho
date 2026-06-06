import { Guide } from './types';

export interface SearchItem {
  title: string;
  slug: string;
  category: string;
  description: string;
}

export function buildSearchIndex(guides: Guide[]): SearchItem[] {
  return guides.map(guide => ({
    title: guide.frontmatter.title,
    slug: guide.slug,
    category: guide.category,
    description: guide.frontmatter.description
  }));
}
