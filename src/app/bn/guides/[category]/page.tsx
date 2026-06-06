import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import GuideCard from '@/components/shared/GuideCard';
import { CATEGORIES } from '@/lib/constants';
import { getCategoryBySlug, getGuidesByCategory } from '@/lib/content';
import { getCategoryText, ui } from '@/lib/i18n';

export const dynamicParams = false;

interface BanglaCategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({ params }: BanglaCategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return {};

  const categoryText = getCategoryText(category, 'bn');
  return {
    title: `${categoryText.name} ${ui.bn.categorySuffix}`,
    description: categoryText.description,
    alternates: {
      canonical: `/bn/guides/${category}`,
      languages: {
        en: `/guides/${category}`,
        bn: `/bn/guides/${category}`,
      },
    },
  };
}

export default async function BanglaCategoryPage({ params }: BanglaCategoryPageProps) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const categoryText = getCategoryText(category, 'bn');
  const categoryGuides = getGuidesByCategory(category);

  return (
    <div className="mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: categoryText.name, href: `/bn/guides/${category}` }]} />

      <div className="max-w-2xl mb-12 border-b border-neutral-200 pb-8">
        <h1 className="font-display text-2xl font-bold tracking-tight text-black sm:text-3xl">
          {categoryText.name} {ui.bn.categorySuffix}
        </h1>
        <p className="mt-2 text-sm text-neutral-500 leading-relaxed">
          {categoryText.description}
        </p>
      </div>

      {categoryGuides.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryGuides.map((guide) => (
            <GuideCard
              key={guide.slug}
              guide={guide}
              categoryName={categoryText.name}
              locale="bn"
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border border-dashed border-neutral-200 rounded-md bg-neutral-50/50">
          <p className="text-sm text-neutral-400">{ui.bn.noGuides}</p>
        </div>
      )}
    </div>
  );
}
