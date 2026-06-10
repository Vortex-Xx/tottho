import { Metadata } from 'next';
import { Suspense } from 'react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import SearchContainer from '@/components/search/SearchContainer';
import { getAllGuides } from '@/lib/content';
import { buildSearchIndex } from '@/lib/search';
import { ui } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'সেবা খুঁজুন',
  description: 'পাসপোর্ট, ড্রাইভিং লাইসেন্স, এনআইডি, জন্ম নিবন্ধন ও ই-টিআইএন গাইড খুঁজুন।',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: '/search',
    languages: {
      en: '/en/search',
      bn: '/search',
    },
  },
};

export default function BanglaSearchPage() {
  const allGuides = getAllGuides();
  const searchItems = buildSearchIndex(allGuides, 'bn');
  const copy = ui.bn;

  return (
    <div className="mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: copy.searchServices, href: '/bn/search' }]} />

      <div className="max-w-2xl mb-8 space-y-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-black sm:text-3xl">
          {copy.searchTitle}
        </h1>
        <p className="text-sm text-neutral-500 leading-relaxed">
          {copy.searchText}
        </p>
      </div>

      <Suspense fallback={<div className="h-12 bg-neutral-100 rounded-md w-full max-w-2xl animate-pulse" />}>
        <SearchContainer items={searchItems} guides={allGuides} locale="bn" />
      </Suspense>
    </div>
  );
}
