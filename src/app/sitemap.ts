import { MetadataRoute } from 'next';
import { getAllGuides } from '@/lib/content';
import { SITE_URL, CATEGORIES } from '@/lib/constants';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const allGuides = getAllGuides();

  // Bangla (default) base site pages
  const banglaStaticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/search`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/disclaimer`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];

  // Bangla category pages
  const banglaCategoryPages: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${SITE_URL}/guides/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // Bangla guide pages
  const banglaGuidePages: MetadataRoute.Sitemap = allGuides.map((guide) => ({
    url: `${SITE_URL}/guides/${guide.category}/${guide.slug}`,
    lastModified: new Date(guide.frontmatter.lastUpdated),
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  // English base site pages
  const englishStaticPages: MetadataRoute.Sitemap = [
    '/en',
    '/en/search',
    '/en/about',
    '/en/privacy',
    '/en/terms',
    '/en/disclaimer',
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: path === '/en' ? 0.95 : 0.6,
  }));

  // English category pages
  const englishCategoryPages: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${SITE_URL}/en/guides/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  // English guide pages
  const englishGuidePages: MetadataRoute.Sitemap = allGuides.map((guide) => ({
    url: `${SITE_URL}/en/guides/${guide.category}/${guide.slug}`,
    lastModified: new Date(guide.frontmatter.lastUpdated),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [
    ...banglaStaticPages,
    ...banglaCategoryPages,
    ...banglaGuidePages,
    ...englishStaticPages,
    ...englishCategoryPages,
    ...englishGuidePages,
  ];
}
