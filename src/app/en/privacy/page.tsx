import { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${SITE_NAME}. Learn how we protect user data and maintain transparency.`,
  alternates: {
    canonical: '/en/privacy',
    languages: {
      en: '/privacy',
      bn: '/bn/privacy',
    },
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl w-full px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Privacy Policy', href: '/en/privacy' }]} />

      <div className="space-y-6">
        
        {/* Header */}
        <div className="border-b border-neutral-200 pb-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-black">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs font-mono text-neutral-400">
            Last Updated: June 2026
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-neutral max-w-none text-neutral-800 space-y-6 text-sm">
          <p className="leading-relaxed">
            At {SITE_NAME}, accessible from {SITE_URL}, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by {SITE_NAME} and how we use it.
          </p>

          <h2 className="text-base font-bold text-black font-display pt-4">1. Log Files</h2>
          <p className="leading-relaxed">
            {SITE_NAME} follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this as part of hosting services&apos; analytics. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable. The purpose of the information is for analyzing trends, administering the site, tracking users&apos; movement on the website, and gathering demographic information.
          </p>

          <h2 className="text-base font-bold text-black font-display pt-4">2. Cookies and Web Beacons</h2>
          <p className="leading-relaxed">
            Like any other website, {SITE_NAME} uses &quot;cookies&quot;. These cookies are used to store information including visitors&apos; preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users&apos; experience by customizing our web page content based on visitors&apos; browser type and/or other information.
          </p>

          <h2 className="text-base font-bold text-black font-display pt-4">3. Google DoubleClick DART Cookie</h2>
          <p className="leading-relaxed">
            Google is one of the third-party vendors on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to {SITE_URL} and other sites on the internet. However, visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the following URL: <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">https://policies.google.com/technologies/ads</a>.
          </p>

          <h2 className="text-base font-bold text-black font-display pt-4">4. Advertising Partners Privacy Policies</h2>
          <p className="leading-relaxed">
            Third-party ad servers or ad networks use technologies like cookies, JavaScript, or Web Beacons that are used in their respective advertisements and links that appear on {SITE_NAME}, which are sent directly to users&apos; browsers. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content that you see on websites that you visit.
          </p>
          <p className="leading-relaxed">
            Note that {SITE_NAME} has no access to or control over these cookies that are used by third-party advertisers.
          </p>

          <h2 className="text-base font-bold text-black font-display pt-4">5. Third Party Privacy Policies</h2>
          <p className="leading-relaxed">
            {SITE_NAME}&apos;s Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information. It may include their practices and instructions about how to opt-out of certain options.
          </p>

          <h2 className="text-base font-bold text-black font-display pt-4">6. Consent</h2>
          <p className="leading-relaxed">
            By using our website, you hereby consent to our Privacy Policy and agree to its Terms and Conditions.
          </p>
        </div>

      </div>
    </div>
  );
}
