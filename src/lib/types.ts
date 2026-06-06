export interface CommonMistake {
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SourceItem {
  title: string;
  url: string;
}

export interface GuideFrontmatter {
  title: string;
  slug: string;
  description: string;
  category: string;
  lastUpdated: string;
  featured?: boolean;
  estimatedCost: string;
  processingTime: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  requiredDocuments: string[];
  commonMistakes: CommonMistake[];
  faqs: FAQItem[];
  sources: SourceItem[];
  relatedGuides?: string[]; // array of 'category/slug' or just 'slug' if in same category
}

export interface Guide {
  frontmatter: GuideFrontmatter;
  content: string;
  slug: string;
  category: string;
}

export interface Category {
  name: string;
  slug: string;
  icon: string; // Name of the icon component to render
  description: string;
}

export interface SearchResult {
  title: string;
  slug: string;
  category: string;
  description: string;
}
