import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Guide } from '@/lib/types';
import { CATEGORIES } from '@/lib/constants';
import { getCategoryText, getGuideText, Locale, localizedPath, ui } from '@/lib/i18n';

interface RelatedGuidesProps {
  relatedSlugs?: string[];
  allGuides: Guide[];
  currentSlug: string;
  currentCategory: string;
  locale?: Locale;
}

export function RelatedGuides({ relatedSlugs, allGuides, currentSlug, currentCategory, locale = 'en' }: RelatedGuidesProps) {
  // Find up to 3 related guides
  let related: Guide[] = [];

  if (relatedSlugs && relatedSlugs.length > 0) {
    // Explicitly set related guides
    related = relatedSlugs
      .map(ref => {
        const [cat, slug] = ref.includes('/') ? ref.split('/') : [currentCategory, ref];
        return allGuides.find(g => g.category === cat && g.slug === slug);
      })
      .filter((g): g is Guide => !!g);
  } else {
    // Implicitly set: guides in the same category, excluding current
    related = allGuides
      .filter(g => g.category === currentCategory && g.slug !== currentSlug)
      .slice(0, 3);
  }

  if (related.length === 0) return null;

  const getCategoryName = (slug: string) => {
    return getCategoryText(slug, locale).name || CATEGORIES.find(c => c.slug === slug)?.name || slug;
  };

  return (
    <div className="my-10 border-t border-neutral-200 pt-8 no-print">
      <h3 className="text-sm font-bold uppercase tracking-wider text-black mb-6 font-display">
        {locale === 'bn' ? 'সম্পর্কিত গাইড' : 'Related Process Guides'}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {related.map((guide) => (
          <Link 
            key={guide.slug}
            href={localizedPath(locale, `/guides/${guide.category}/${guide.slug}`)}
            className="group block border border-neutral-200 p-5 rounded-md hover:border-black transition-all bg-white"
          >
            <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400 mb-1">
              {getCategoryName(guide.category)}
            </span>
            <h4 className="text-sm font-bold text-black group-hover:underline decoration-1 underline-offset-4 font-display mb-2 line-clamp-2">
              {getGuideText(guide, locale).title}
            </h4>
            <p className="text-xs text-neutral-500 line-clamp-2 mb-4">
              {getGuideText(guide, locale).description}
            </p>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-black uppercase">
              {locale === 'bn' ? ui.bn.readGuide : 'View Guide'}
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
export default RelatedGuides;
