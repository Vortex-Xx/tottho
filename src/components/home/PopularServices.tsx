import { CATEGORIES } from '@/lib/constants';
import ServiceCard from '@/components/shared/ServiceCard';

interface PopularServicesProps {
  guideCounts: Record<string, number>;
}

export default function PopularServices({ guideCounts }: PopularServicesProps) {
  return (
    <section className="py-16 bg-neutral-50/50 border-b border-neutral-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-2xl font-bold tracking-tight text-black sm:text-3xl">
            Popular Services
          </h2>
          <p className="mt-2 text-sm text-neutral-500 leading-relaxed">
            Select a service category below to view detailed, verified guides on required documents, fee structures, and application procedures.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((category) => (
            <ServiceCard
              key={category.slug}
              name={category.name}
              slug={category.slug}
              iconName={category.icon}
              description={category.description}
              guideCount={guideCounts[category.slug] || 0}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
export { PopularServices };
