import { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { SITE_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: `Official disclaimer for ${SITE_NAME}. Read our non-affiliation notice regarding Bangladesh government offices.`,
  alternates: {
    canonical: '/en/disclaimer',
    languages: {
      en: '/disclaimer',
      bn: '/bn/disclaimer',
    },
  },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl w-full px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Disclaimer', href: '/en/disclaimer' }]} />

      <div className="space-y-6">
        
        {/* Header */}
        <div className="border-b border-neutral-200 pb-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-black">
            Disclaimer
          </h1>
          <p className="mt-2 text-xs font-mono text-neutral-400">
            Last Updated: June 2026
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-neutral max-w-none text-neutral-800 space-y-6 text-sm">
          
          <h2 className="text-base font-bold text-black font-display pt-2">1. Government Non-Affiliation</h2>
          <p className="leading-relaxed">
            {SITE_NAME} is a private, independent website. <strong>We are NOT associated, affiliated, authorized, endorsed by, or in any way officially connected with the Government of the People&apos;s Republic of Bangladesh</strong> or any government agency, department, commission, or office.
          </p>
          <p className="leading-relaxed">
            All services, department names, logo symbols, brand marks, and acronyms mentioned across our guides (including but not limited to BRTA, Department of Immigration & Passports, National Identity Registration Wing, NIDW, National Board of Revenue, NBR) are trademarks or registered trademarks of their respective official holders. Mentioning them does not imply any affiliation with or endorsement by them.
          </p>

          <h2 className="text-base font-bold text-black font-display pt-4">2. Information Sourcing and Accuracy</h2>
          <p className="leading-relaxed">
            The content provided on this website is for general informational and educational purposes only. While we make every manual effort to research, verify, and transcribe information from official government circulars, portals, and notifications, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the guides or links.
          </p>
          <p className="leading-relaxed">
            Government laws, circulars, fee structures, and application portals change frequently. <strong>Always verify requirements directly with the official government authority before making payments or submitting applications.</strong>
          </p>

          <h2 className="text-base font-bold text-black font-display pt-4">3. External Links Disclaimer</h2>
          <p className="leading-relaxed">
            Through this website, you can link to other websites that are not under the control of {SITE_NAME}. We have no control over the nature, content, and availability of those sites. The inclusion of any links does not necessarily imply a recommendation or endorse the views expressed within them. We are not responsible for any issues arising from your interaction with external portals.
          </p>

          <h2 className="text-base font-bold text-black font-display pt-4">4. Limitation of Liability</h2>
          <p className="leading-relaxed">
            In no event will {SITE_NAME} be liable for any loss or damage including, without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this website.
          </p>
        </div>

      </div>
    </div>
  );
}
