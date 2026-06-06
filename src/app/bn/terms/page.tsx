import { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { SITE_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'ব্যবহারের শর্ত',
  description: `${SITE_NAME} ব্যবহারের সাধারণ শর্ত।`,
  alternates: {
    canonical: '/bn/terms',
    languages: {
      en: '/terms',
      bn: '/bn/terms',
    },
  },
};

export default function BanglaTermsPage() {
  return (
    <div className="mx-auto max-w-3xl w-full px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'ব্যবহারের শর্ত', href: '/bn/terms' }]} />
      <div className="space-y-6">
        <div className="border-b border-neutral-200 pb-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-black">ব্যবহারের শর্ত</h1>
          <p className="mt-2 text-xs font-mono text-neutral-400">সর্বশেষ আপডেট: জুন ২০২৬</p>
        </div>
        <div className="prose prose-neutral max-w-none text-neutral-800 space-y-6 text-sm">
          <p>{SITE_NAME}-এর গাইডগুলো সাধারণ তথ্য ও প্রস্তুতির সহায়তার জন্য। এগুলো কোনো আইনগত, আর্থিক বা সরকারি অনুমোদনের বিকল্প নয়।</p>
          <p>আপনি ব্যক্তিগত ব্যবহারের জন্য গাইড পড়তে ও প্রিন্ট করতে পারেন। অনুমতি ছাড়া সম্পূর্ণ কনটেন্ট পুনঃপ্রকাশ বা বাণিজ্যিকভাবে ব্যবহার করা যাবে না।</p>
          <p>সরকারি নিয়ম, ফি ও পোর্টাল বদলাতে পারে। সিদ্ধান্ত নেওয়ার আগে অফিসিয়াল উৎস যাচাই করার দায়িত্ব ব্যবহারকারীর।</p>
        </div>
      </div>
    </div>
  );
}
