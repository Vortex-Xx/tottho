import { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { SITE_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'পরিচিতি',
  description: `${SITE_NAME} কীভাবে বাংলাদেশের সরকারি কাজ সহজ ভাষায় বোঝায়।`,
  alternates: {
    canonical: '/bn/about',
    languages: {
      en: '/about',
      bn: '/bn/about',
    },
  },
};

export default function BanglaAboutPage() {
  return (
    <div className="mx-auto max-w-3xl w-full px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'পরিচিতি', href: '/bn/about' }]} />
      <div className="space-y-6">
        <div className="border-b border-neutral-200 pb-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-black">
            {SITE_NAME} সম্পর্কে
          </h1>
          <p className="mt-2 text-sm text-neutral-500 leading-relaxed">
            আমাদের লক্ষ্য হলো সরকারি নির্দেশনা সহজ বাংলা ও ইংরেজিতে ধাপে ধাপে বোঝানো।
          </p>
        </div>
        <div className="prose prose-neutral max-w-none text-neutral-800 space-y-6">
          <p>
            পাসপোর্ট, ড্রাইভিং লাইসেন্স, এনআইডি, জন্ম নিবন্ধন বা কর নিবন্ধনের নিয়ম অনেক সময় একাধিক ওয়েবসাইটে ছড়িয়ে থাকে। {SITE_NAME} সেই তথ্যগুলো পরিষ্কারভাবে সাজিয়ে দেয়, যাতে মানুষ অফিসে যাওয়ার আগে কী লাগবে তা বুঝতে পারে।
          </p>
          <p>
            আমরা গাইড বানানোর সময় সরকারি পোর্টাল, বিজ্ঞপ্তি এবং সংশ্লিষ্ট দপ্তরের প্রকাশিত নির্দেশনা মিলিয়ে দেখি। এটি কোনো সরকারি ওয়েবসাইট নয়; তাই আবেদন জমা দেওয়ার আগে অফিসিয়াল উৎস আবার যাচাই করা উচিত।
          </p>
        </div>
      </div>
    </div>
  );
}
