import { Guide } from '@/lib/types';
import { CATEGORIES } from '@/lib/constants';
import GuideCard from '@/components/shared/GuideCard';
import { getCategoryText, Locale, ui } from '@/lib/i18n';

interface RecentlyUpdatedProps {
  guides: Guide[];
  locale?: Locale;
}

export default function RecentlyUpdated({ guides, locale = 'en' }: RecentlyUpdatedProps) {
  if (!guides || guides.length === 0) return null;
  const copy = ui[locale];

  const getCategoryName = (slug: string) => {
    return getCategoryText(slug, locale).name || CATEGORIES.find(c => c.slug === slug)?.name || slug;
  };

  return (
    <section className="py-16 bg-white border-b border-neutral-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-2xl font-bold tracking-tight text-black sm:text-3xl">
            {copy.recentlyUpdated}
          </h2>
          <p className="mt-2 text-sm text-neutral-500 leading-relaxed">
            {copy.recentlyUpdatedText}
          </p>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide) => (
            <GuideCard
              key={`${guide.category}-${guide.slug}`}
              guide={guide}
              categoryName={getCategoryName(guide.category)}
              locale={locale}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
export { RecentlyUpdated };
