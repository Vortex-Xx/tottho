import { Guide } from '@/lib/types';
import { CATEGORIES } from '@/lib/constants';
import GuideCard from '@/components/shared/GuideCard';

interface RecentlyUpdatedProps {
  guides: Guide[];
}

export default function RecentlyUpdated({ guides }: RecentlyUpdatedProps) {
  if (!guides || guides.length === 0) return null;

  const getCategoryName = (slug: string) => {
    return CATEGORIES.find(c => c.slug === slug)?.name || slug;
  };

  return (
    <section className="py-16 bg-white border-b border-neutral-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-2xl font-bold tracking-tight text-black sm:text-3xl">
            Recently Updated Guides
          </h2>
          <p className="mt-2 text-sm text-neutral-500 leading-relaxed">
            Stay informed with the latest procedures, fee schedules, and requirements for Bangladesh public services.
          </p>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide) => (
            <GuideCard
              key={`${guide.category}-${guide.slug}`}
              guide={guide}
              categoryName={getCategoryName(guide.category)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
export { RecentlyUpdated };
