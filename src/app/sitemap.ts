import { MetadataRoute } from 'next';
import { getAllGuides } from '@/lib/content';
import { SITE_URL, CATEGORIES } from '@/lib/constants';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const allGuides = getAllGuides();
  
  // Base site pages
  const staticPages: MetadataRoute.Sitemap = [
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

  // Category index pages
  const categoryPages: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${SITE_URL}/guides/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // Individual guide pages
  const guidePages: MetadataRoute.Sitemap = allGuides.map((guide) => ({
    url: `${SITE_URL}/guides/${guide.category}/${guide.slug}`,
    lastModified: new Date(guide.frontmatter.lastUpdated),
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const banglaStaticPages: MetadataRoute.Sitemap = [
    '',
    '/search',
    '/about',
    '/privacy',
    '/terms',
    '/disclaimer',
  ].map((path) => ({
    url: `${SITE_URL}/bn${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: path === '' ? 0.95 : 0.7,
  }));

  const banglaCategoryPages: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${SITE_URL}/bn/guides/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const banglaGuidePages: MetadataRoute.Sitemap = allGuides.map((guide) => ({
    url: `${SITE_URL}/bn/guides/${guide.category}/${guide.slug}`,
    lastModified: new Date(guide.frontmatter.lastUpdated),
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  return [
    ...staticPages,
    ...categoryPages,
    ...guidePages,
    ...banglaStaticPages,
    ...banglaCategoryPages,
    ...banglaGuidePages,
  ];
}
