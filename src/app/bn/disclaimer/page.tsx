import { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { SITE_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'দায়মুক্তি',
  description: `${SITE_NAME}-এর সরকারি অ-সম্পৃক্ততা এবং তথ্য যাচাই সম্পর্কিত ঘোষণা।`,
  alternates: {
    canonical: '/bn/disclaimer',
    languages: {
      en: '/disclaimer',
      bn: '/bn/disclaimer',
    },
  },
};

export default function BanglaDisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl w-full px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'দায়মুক্তি', href: '/bn/disclaimer' }]} />
      <div className="space-y-6">
        <div className="border-b border-neutral-200 pb-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-black">দায়মুক্তি</h1>
          <p className="mt-2 text-xs font-mono text-neutral-400">সর্বশেষ আপডেট: জুন ২০২৬</p>
        </div>
        <div className="prose prose-neutral max-w-none text-neutral-800 space-y-6 text-sm">
          <p>{SITE_NAME} একটি স্বাধীন তথ্যভিত্তিক ওয়েবসাইট। এটি বাংলাদেশ সরকার বা কোনো সরকারি দপ্তরের মালিকানাধীন, অনুমোদিত বা পরিচালিত নয়।</p>
          <p>গাইডগুলো সরকারি উৎস দেখে লেখা হলেও নিয়ম, ফি, সময়সীমা বা পোর্টাল যেকোনো সময় বদলাতে পারে। আবেদন, পেমেন্ট বা জমা দেওয়ার আগে সংশ্লিষ্ট অফিসিয়াল ওয়েবসাইট যাচাই করুন।</p>
          <p>বহিরাগত সরকারি বা তৃতীয় পক্ষের লিংকে গিয়ে যে কাজ করবেন, তার দায় সংশ্লিষ্ট পোর্টাল ও ব্যবহারকারীর নিজস্ব সিদ্ধান্তের ওপর নির্ভর করবে।</p>
        </div>
      </div>
    </div>
  );
}
