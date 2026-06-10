import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CATEGORIES } from '@/lib/constants';
import { getGuidesByCategory, getCategoryBySlug } from '@/lib/content';
import GuideCard from '@/components/shared/GuideCard';
import Breadcrumbs from '@/components/layout/Breadcrumbs';

// Enforce strict static routing (404 on invalid categories)
export const dynamicParams = false;

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);

  if (!cat) {
    return {};
  }

  return {
    title: `${cat.name} Processes`,
    description: cat.description,
    alternates: {
      canonical: `/guides/${category}`,
      languages: {
        en: `/guides/${category}`,
        bn: `/bn/guides/${category}`,
      },
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  
  if (!cat) {
    notFound();
  }

  const categoryGuides = getGuidesByCategory(category);

  return (
    <div className="mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: cat.name, href: `/guides/${category}` }]} />

      {/* Category Header */}
      <div className="max-w-2xl mb-12 border-b border-neutral-200 pb-8">
        <h1 className="font-display text-2xl font-bold tracking-tight text-black sm:text-3xl">
          {cat.name} Guides
        </h1>
        <p className="mt-2 text-sm text-neutral-500 leading-relaxed">
          {cat.description}
        </p>
      </div>

      {/* Guides Grid */}
      {categoryGuides.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryGuides.map((guide) => (
            <GuideCard
              key={guide.slug}
              guide={guide}
              categoryName={cat.name}
              locale="en"
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border border-dashed border-neutral-200 rounded-md bg-neutral-50/50">
          <p className="text-sm text-neutral-400">
            No guides available for this category yet. Guides will be posted soon.
          </p>
        </div>
      )}

    </div>
  );
}
