import { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import PopularServices from '@/components/home/PopularServices';
import RecentlyUpdated from '@/components/home/RecentlyUpdated';
import TrustSection from '@/components/home/TrustSection';
import JsonLd from '@/components/seo/JsonLd';
import { getAllGuides } from '@/lib/content';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import { ui } from '@/lib/i18n';

export const metadata: Metadata = {
  title: `${SITE_NAME} বাংলা - সরকারি কাজ সহজ ভাষায়`,
  description: ui.bn.siteDescription,
  alternates: {
    canonical: '/bn',
    languages: {
      en: '/',
      bn: '/bn',
    },
  },
};

export default function BanglaHomePage() {
  const allGuides = getAllGuides();
  const guideCounts: Record<string, number> = {};
  allGuides.forEach((guide) => {
    guideCounts[guide.category] = (guideCounts[guide.category] || 0) + 1;
  });

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${SITE_NAME} বাংলা`,
    url: `${SITE_URL}/bn`,
    description: ui.bn.siteDescription,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/bn/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <JsonLd schema={websiteSchema} />
      <HeroSection locale="bn" />
      <PopularServices guideCounts={guideCounts} locale="bn" />
      <RecentlyUpdated guides={allGuides.slice(0, 3)} locale="bn" />
      <TrustSection locale="bn" />
    </>
  );
}
