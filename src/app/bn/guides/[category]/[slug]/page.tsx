import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import BanglaGuideOverview from '@/components/guide/BanglaGuideOverview';
import GuideHeader from '@/components/guide/GuideHeader';
import QuickSummary from '@/components/guide/QuickSummary';
import RelatedGuides from '@/components/guide/RelatedGuides';
import AdPlaceholder from '@/components/shared/AdPlaceholder';
import PrintButton from '@/components/shared/PrintButton';
import JsonLd from '@/components/seo/JsonLd';
import { getMDXComponents } from '@/mdx-components';
import { getAllGuides, getCategoryBySlug, getGuideBySlug } from '@/lib/content';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import { getCategoryText, getGuideText, ui } from '@/lib/i18n';

export const dynamicParams = false;

interface BanglaGuidePageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return getAllGuides().map((guide) => ({
    category: guide.category,
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: BanglaGuidePageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const guide = getGuideBySlug(category, slug);
  if (!guide) return {};

  const guideText = getGuideText(guide, 'bn');
  return {
    title: guideText.title,
    description: guideText.description,
    alternates: {
      canonical: `/bn/guides/${category}/${slug}`,
      languages: {
        en: `/guides/${category}/${slug}`,
        bn: `/bn/guides/${category}/${slug}`,
      },
    },
    openGraph: {
      type: 'article',
      title: guideText.title,
      description: guideText.description,
      url: `${SITE_URL}/bn/guides/${category}/${slug}`,
      publishedTime: guide.frontmatter.lastUpdated,
      authors: [SITE_NAME],
    },
  };
}

export default async function BanglaGuidePage({ params }: BanglaGuidePageProps) {
  const { category, slug } = await params;
  const guide = getGuideBySlug(category, slug);
  if (!guide || !getCategoryBySlug(category)) notFound();

  const guideText = getGuideText(guide, 'bn');
  const categoryText = getCategoryText(category, 'bn');
  const mdxComponents = getMDXComponents();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guideText.title,
    description: guideText.description,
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
    inLanguage: 'bn',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/bn/guides/${category}/${slug}`,
    },
  };

  return (
    <div className="mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd schema={articleSchema} />
      <Breadcrumbs
        items={[
          { label: categoryText.name, href: `/bn/guides/${category}` },
          { label: guideText.title },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <article className="lg:col-span-8">
          <GuideHeader
            title={guideText.title}
            lastUpdated={guide.frontmatter.lastUpdated}
            categoryName={categoryText.name}
            categorySlug={category}
            locale="bn"
          />

          <AdPlaceholder position="top" />

          <QuickSummary
            cost={guide.frontmatter.estimatedCost}
            time={guide.frontmatter.processingTime}
            difficulty={guide.frontmatter.difficulty}
            locale="bn"
          />

          <BanglaGuideOverview title={guideText.title} summary={guideText.summary} steps={guideText.steps} />

          <details className="my-6 rounded-md border border-neutral-200 bg-white">
            <summary className="cursor-pointer px-5 py-4 text-sm font-bold text-black">
              {ui.bn.englishDetails}
            </summary>
            <div className="prose prose-neutral max-w-none border-t border-neutral-100 px-5 pb-5">
              <MDXRemote source={guide.content} components={mdxComponents} />
            </div>
          </details>

          <AdPlaceholder position="bottom" />

          <RelatedGuides
            relatedSlugs={guide.frontmatter.relatedGuides}
            allGuides={getAllGuides()}
            currentSlug={slug}
            currentCategory={category}
            locale="bn"
          />
        </article>

        <aside className="hidden lg:block lg:col-span-4 no-print">
          <div className="sticky top-24 border border-neutral-200 p-6 rounded-md bg-neutral-50/50 space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-black font-mono mb-2">
                {ui.bn.requirementsOverview}
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                {ui.bn.requirementsText}
              </p>
            </div>

            <div className="border-t border-neutral-200 pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-black font-mono mb-3">
                {ui.bn.keyMetrics}
              </h4>
              <dl className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <dt className="text-neutral-400 font-mono">{ui.bn.cost}</dt>
                  <dd className="font-semibold text-neutral-800">{guide.frontmatter.estimatedCost}</dd>
                </div>
                <div>
                  <dt className="text-neutral-400 font-mono">{ui.bn.time}</dt>
                  <dd className="font-semibold text-neutral-800">{guide.frontmatter.processingTime}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-neutral-400 font-mono">{ui.bn.difficulty}</dt>
                  <dd className="font-semibold text-neutral-800">{guide.frontmatter.difficulty}</dd>
                </div>
              </dl>
            </div>

            <PrintButton label={ui.bn.printGuide} />
          </div>
        </aside>
      </div>
    </div>
  );
}
