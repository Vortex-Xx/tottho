import { Metadata } from 'next';
import { Suspense } from 'react';
import SearchContainer from '@/components/search/SearchContainer';
import { getAllGuides } from '@/lib/content';
import { buildSearchIndex } from '@/lib/search';
import Breadcrumbs from '@/components/layout/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Search Services',
  description: 'Search Bangladesh passport, driving license, NID, birth certificate, and e-TIN application guides.',
  robots: {
    index: false, // Prevents search result pages from cluttering search engines
    follow: true,
  },
  alternates: {
    canonical: '/search',
  },
};

export default function SearchPage() {
  const allGuides = getAllGuides();
  const searchItems = buildSearchIndex(allGuides, 'en');

  return (
    <div className="mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Search Services', href: '/search' }]} />

      <div className="max-w-2xl mb-8 space-y-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-black sm:text-3xl">
          Search Government Services
        </h1>
        <p className="text-sm text-neutral-500 leading-relaxed">
          Search our database of step-by-step guides using keywords, titles, or service categories.
        </p>
      </div>

      {/* Suspense is required for searchParams usage inside SSG output: 'export' */}
      <Suspense fallback={
        <div className="space-y-4 animate-pulse">
          <div className="h-12 bg-neutral-100 rounded-md w-full max-w-2xl" />
          <div className="h-8 bg-neutral-100 rounded-full w-full max-w-lg" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="h-32 bg-neutral-50 rounded-md" />
            <div className="h-32 bg-neutral-50 rounded-md" />
          </div>
        </div>
      }>
        <SearchContainer items={searchItems} guides={allGuides} locale="en" />
      </Suspense>

    </div>
  );
}
