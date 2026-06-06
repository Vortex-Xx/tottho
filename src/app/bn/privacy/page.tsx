import { Metadata } from 'next';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { SITE_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'গোপনীয়তা নীতি',
  description: `${SITE_NAME} ব্যবহারকারীর তথ্য কীভাবে বিবেচনা করে।`,
  alternates: {
    canonical: '/bn/privacy',
    languages: {
      en: '/privacy',
      bn: '/bn/privacy',
    },
  },
};

export default function BanglaPrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl w-full px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'গোপনীয়তা নীতি', href: '/bn/privacy' }]} />
      <div className="space-y-6">
        <div className="border-b border-neutral-200 pb-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-black">গোপনীয়তা নীতি</h1>
          <p className="mt-2 text-xs font-mono text-neutral-400">সর্বশেষ আপডেট: জুন ২০২৬</p>
        </div>
        <div className="prose prose-neutral max-w-none text-neutral-800 space-y-6 text-sm">
          <p>{SITE_NAME} ব্যবহার করতে সাধারণত ব্যক্তিগত অ্যাকাউন্ট লাগে না। ভবিষ্যতে অ্যানালিটিক্স, বিজ্ঞাপন বা নিরাপত্তার প্রয়োজনে সীমিত লগ/কুকি ব্যবহার হতে পারে।</p>
          <p>তৃতীয় পক্ষের বিজ্ঞাপন বা অ্যানালিটিক্স সেবা নিজস্ব কুকি ব্যবহার করতে পারে। এ ধরনের সেবার নিজস্ব গোপনীয়তা নীতি প্রযোজ্য হবে।</p>
          <p>কোনো সরকারি আবেদন জমা দেওয়ার সময় আপনার তথ্য সরাসরি সংশ্লিষ্ট সরকারি পোর্টালে যায়, {SITE_NAME}-এ নয়।</p>
        </div>
      </div>
    </div>
  );
}
