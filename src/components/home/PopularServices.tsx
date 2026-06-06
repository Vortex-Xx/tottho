import { CATEGORIES } from '@/lib/constants';
import ServiceCard from '@/components/shared/ServiceCard';
import { getCategoryText, Locale, ui } from '@/lib/i18n';

interface PopularServicesProps {
  guideCounts: Record<string, number>;
  locale?: Locale;
}

export default function PopularServices({ guideCounts, locale = 'en' }: PopularServicesProps) {
  const copy = ui[locale];

  return (
    <section className="py-16 bg-neutral-50/50 border-b border-neutral-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-2xl font-bold tracking-tight text-black sm:text-3xl">
            {copy.popularServices}
          </h2>
          <p className="mt-2 text-sm text-neutral-500 leading-relaxed">
            {copy.popularServicesText}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((category) => (
            <ServiceCard
              key={category.slug}
              name={getCategoryText(category.slug, locale).name}
              slug={category.slug}
              iconName={category.icon}
              description={getCategoryText(category.slug, locale).description}
              guideCount={guideCounts[category.slug] || 0}
              locale={locale}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
export { PopularServices };
