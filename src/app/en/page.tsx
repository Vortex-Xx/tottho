import { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import PopularServices from '@/components/home/PopularServices';
import RecentlyUpdated from '@/components/home/RecentlyUpdated';
import TrustSection from '@/components/home/TrustSection';
import { getAllGuides } from '@/lib/content';
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from '@/lib/constants';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: `${SITE_NAME} — Bangladesh Government Process Simplifier`,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/en',
    languages: {
      en: '/en',
      bn: '/',
    },
  },
};

export default function HomePage() {
  const allGuides = getAllGuides();
  
  // Calculate guide count per category
  const guideCounts: Record<string, number> = {};
  allGuides.forEach((guide) => {
    guideCounts[guide.category] = (guideCounts[guide.category] || 0) + 1;
  });

  // Get recently updated guides (max 3)
  const recentlyUpdated = allGuides.slice(0, 3);

  // WebSite Schema Markup
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: `${SITE_URL}/en`,
    description: SITE_DESCRIPTION,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/en/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <JsonLd schema={websiteSchema} />
      
      <HeroSection locale="en" />
      
      <PopularServices guideCounts={guideCounts} locale="en" />
      
      <RecentlyUpdated guides={recentlyUpdated} locale="en" />
      
      <TrustSection locale="en" />
    </>
  );
}
