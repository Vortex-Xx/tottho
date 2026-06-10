import { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms of Service and usage policies for the ${SITE_NAME} website.`,
  alternates: {
    canonical: '/en/terms',
    languages: {
      en: '/terms',
      bn: '/bn/terms',
    },
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl w-full px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Terms of Service', href: '/en/terms' }]} />

      <div className="space-y-6">
        
        {/* Header */}
        <div className="border-b border-neutral-200 pb-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-black">
            Terms of Service
          </h1>
          <p className="mt-2 text-xs font-mono text-neutral-400">
            Last Updated: June 2026
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-neutral max-w-none text-neutral-800 space-y-6 text-sm">
          <p className="leading-relaxed">
            Welcome to {SITE_NAME}. By accessing this website (located at {SITE_URL}), you agree to be bound by these Terms of Service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.
          </p>

          <h2 className="text-base font-bold text-black font-display pt-4">1. Use License</h2>
          <p className="leading-relaxed">
            Permission is granted to temporarily download one copy of the materials (information or guides) on {SITE_NAME} for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Modify or copy the materials.</li>
            <li>Use the materials for any commercial purpose, or for any public display (commercial or non-commercial).</li>
            <li>Attempt to decompile or reverse engineer any software or component contained on the website.</li>
            <li>Remove any copyright or other proprietary notations from the materials.</li>
            <li>Transfer the materials to another person or &quot;mirror&quot; the materials on any other server.</li>
          </ul>

          <h2 className="text-base font-bold text-black font-display pt-4">2. Disclaimer</h2>
          <p className="leading-relaxed">
            The materials on {SITE_NAME} are provided on an &apos;as is&apos; basis. {SITE_NAME} makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
          </p>
          <p className="leading-relaxed">
            Further, {SITE_NAME} does not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its website or otherwise relating to such materials or on any sites linked to this site.
          </p>

          <h2 className="text-base font-bold text-black font-display pt-4">3. Limitations</h2>
          <p className="leading-relaxed">
            In no event shall {SITE_NAME} or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on {SITE_NAME}, even if {SITE_NAME} or a {SITE_NAME} authorized representative has been notified orally or in writing of the possibility of such damage.
          </p>

          <h2 className="text-base font-bold text-black font-display pt-4">4. Accuracy of Materials</h2>
          <p className="leading-relaxed">
            The materials appearing on {SITE_NAME} could include technical, typographical, or photographic errors. {SITE_NAME} does not warrant that any of the materials on its website are accurate, complete or current. We may make changes to the materials contained on its website at any time without notice. However, we do not make any commitment to update the materials.
          </p>
        </div>

      </div>
    </div>
  );
}
