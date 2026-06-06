import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getGuideBySlug, getAllGuides, getCategoryBySlug } from '@/lib/content';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import { useMDXComponents } from '@/mdx-components';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import GuideHeader from '@/components/guide/GuideHeader';
import QuickSummary from '@/components/guide/QuickSummary';
import RelatedGuides from '@/components/guide/RelatedGuides';
import AdPlaceholder from '@/components/shared/AdPlaceholder';
import JsonLd from '@/components/seo/JsonLd';

// Enforce strict static routing (404 on invalid parameters)
export const dynamicParams = false;

interface GuidePageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const allGuides = getAllGuides();
  return allGuides.map((guide) => ({
    category: guide.category,
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const guide = getGuideBySlug(category, slug);
  
  if (!guide) {
    return {};
  }

  return {
    title: guide.frontmatter.title,
    description: guide.frontmatter.description,
    alternates: {
      canonical: `/guides/${category}/${slug}`,
    },
    openGraph: {
      type: 'article',
      title: guide.frontmatter.title,
      description: guide.frontmatter.description,
      url: `${SITE_URL}/guides/${category}/${slug}`,
      publishedTime: guide.frontmatter.lastUpdated,
      authors: [SITE_NAME],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.frontmatter.title,
      description: guide.frontmatter.description,
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { category, slug } = await params;
  const guide = getGuideBySlug(category, slug);
  const allGuides = getAllGuides();

  if (!guide) {
    notFound();
  }

  const cat = getCategoryBySlug(category);
  const categoryName = cat ? cat.name : category;

  // Custom components for MDX compilation
  const mdxComponents = useMDXComponents({});

  // Article Schema Markup
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.frontmatter.title,
    description: guide.frontmatter.description,
    datePublished: guide.frontmatter.lastUpdated,
    dateModified: guide.frontmatter.lastUpdated,
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/guides/${category}/${slug}`,
    },
  };

  return (
    <div className="mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
      {/* Article & JSON-LD Schemas */}
      <JsonLd schema={articleSchema} />
      
      {/* Breadcrumbs */}
      <Breadcrumbs 
        items={[
          { label: categoryName, href: `/guides/${category}` },
          { label: guide.frontmatter.title }
        ]} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Content Area */}
        <article className="lg:col-span-8">
          
          {/* Guide Heading Info */}
          <GuideHeader 
            title={guide.frontmatter.title}
            lastUpdated={guide.frontmatter.lastUpdated}
            categoryName={categoryName}
            categorySlug={category}
          />

          {/* Ad Slot: Top */}
          <AdPlaceholder position="top" />

          {/* Summary Box */}
          <QuickSummary 
            cost={guide.frontmatter.estimatedCost}
            time={guide.frontmatter.processingTime}
            difficulty={guide.frontmatter.difficulty}
          />

          {/* MDX Compiled Guide Body */}
          <div className="prose prose-neutral max-w-none my-6">
            <MDXRemote source={guide.content} components={mdxComponents} />
          </div>

          {/* Ad Slot: Bottom */}
          <AdPlaceholder position="bottom" />

          {/* Related Guides navigation list */}
          <RelatedGuides 
            relatedSlugs={guide.frontmatter.relatedGuides}
            allGuides={allGuides}
            currentSlug={slug}
            currentCategory={category}
          />

        </article>

        {/* Sidebar Info/Checklist (Desktop Only) */}
        <aside className="hidden lg:block lg:col-span-4 no-print">
          <div className="sticky top-24 border border-neutral-200 p-6 rounded-md bg-neutral-50/50 space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-black font-mono mb-2">
                Requirements Overview
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Make sure you check the required documents list and print this guide for offline use. This process doesn't require complex agent facilitation.
              </p>
            </div>
            
            <div className="border-t border-neutral-200 pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-black font-mono mb-3">
                Key Metrics
              </h4>
              <dl className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <dt className="text-neutral-400 font-mono">Cost</dt>
                  <dd className="font-semibold text-neutral-800">{guide.frontmatter.estimatedCost}</dd>
                </div>
                <div>
                  <dt className="text-neutral-400 font-mono">Time</dt>
                  <dd className="font-semibold text-neutral-800">{guide.frontmatter.processingTime}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-neutral-400 font-mono">Difficulty</dt>
                  <dd className="font-semibold text-neutral-800">{guide.frontmatter.difficulty}</dd>
                </div>
              </dl>
            </div>
            
            <button
              onClick={() => window.print()}
              className="w-full text-center rounded-md border border-black bg-white hover:bg-neutral-50 text-black py-2.5 text-xs font-mono font-bold transition-colors shadow-sm select-none cursor-pointer"
            >
              Print Guide
            </button>
          </div>
        </aside>

      </div>
    </div>
  );
}
