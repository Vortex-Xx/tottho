import { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { SITE_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn more about ${SITE_NAME} and our mission to simplify government bureaucratic procedures for Bangladeshi citizens.`,
  alternates: {
    canonical: '/en/about',
    languages: {
      en: '/about',
      bn: '/bn/about',
    },
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl w-full px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'About Us', href: '/en/about' }]} />

      <div className="space-y-6">
        
        {/* Title */}
        <div className="border-b border-neutral-200 pb-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-black">
            About {SITE_NAME}
          </h1>
          <p className="mt-2 text-sm text-neutral-500 leading-relaxed font-sans">
            Our mission is to simplify complex government instructions into clear, step-by-step guidance.
          </p>
        </div>

        {/* Content Body */}
        <div className="prose prose-neutral max-w-none text-neutral-800 space-y-6">
          
          <h2 className="text-xl font-bold font-display text-black pt-4">
            The Problem
          </h2>
          <p className="leading-relaxed">
            Obtaining passports, driving licenses, birth certificates, and tax registration in Bangladesh is often perceived as a confusing and highly bureaucratic chore. Official guides can be dispersed across multiple legacy websites, cluttered with bureaucratic jargon, or simply outdated, leading to lost time, unnecessary middleman fees, and repeated trips to government offices.
          </p>

          <h2 className="text-xl font-bold font-display text-black pt-4">
            Our Solution
          </h2>
          <p className="leading-relaxed">
            {SITE_NAME} serves as the most trusted, easy-to-understand information portal for Bangladeshi citizens. We transform convoluted application instructions into logical, clean, step-by-step guides. Every single article outlines:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm">
            <li><strong>Required documents</strong> listed in a clean checklist.</li>
            <li><strong>Accurate fee details</strong> and payment channels.</li>
            <li><strong>Processing time expectations</strong>.</li>
            <li><strong>Common mistakes to avoid</strong> to prevent application rejections.</li>
            <li>Direct links to the <strong>official portals</strong> where actions are taken.</li>
          </ul>

          <h2 className="text-xl font-bold font-display text-black pt-4">
            Strict Information Integrity
          </h2>
          <p className="leading-relaxed">
            We operate on a <strong>zero-crowdsourcing model</strong> to maintain absolute credibility. Unlike open wikis where unverified information can pollute guides, all information on {SITE_NAME} is researched, cross-referenced, and manually validated against official government portals, circulars, and gazettes before publication.
          </p>

          <h2 className="text-xl font-bold font-display text-black pt-4">
            Non-Affiliation Notice
          </h2>
          <p className="leading-relaxed text-neutral-500 italic text-xs border-l-2 border-neutral-300 pl-4 my-6">
            {SITE_NAME} is an independent, private information portal. We are not affiliated, associated,
            authorized, endorsed by, or in any way officially connected with the Government of the
            People&apos;s Republic of Bangladesh, the Bangladesh Road Transport Authority (BRTA), the
            Department of Immigration and Passports, the Election Commission, or any other government
            agency. All official website links are provided solely for user utility.
          </p>

        </div>

      </div>
    </div>
  );
}
