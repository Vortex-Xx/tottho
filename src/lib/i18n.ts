import { CATEGORIES, SITE_DESCRIPTION } from './constants';
import { Guide } from './types';

export type Locale = 'en' | 'bn';

export const LOCALES: Locale[] = ['en', 'bn'];

export function isLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function localePrefix(locale: Locale) {
  return locale === 'en' ? '/en' : '';
}

export function localizedPath(locale: Locale, path: string) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${localePrefix(locale)}${cleanPath}` || '/';
}

export function getLocaleFromPath(pathname: string): Locale {
  return pathname.startsWith('/en') ? 'en' : 'bn';
}

export function switchLocalePath(pathname: string, nextLocale: Locale) {
  if (nextLocale === 'en') {
    // Switch to English: add /en prefix
    const cleanPath = pathname === '/' ? '' : pathname;
    return `/en${cleanPath}` || '/en';
  } else {
    // Switch to Bangla: remove /en prefix
    const withoutLocale = pathname === '/en' ? '/' : pathname.replace(/^\/en(?=\/)/, '');
    return withoutLocale || '/';
  }
}

export const ui = {
  en: {
    badge: 'BD Services',
    home: 'Home',
    services: 'Services',
    about: 'About',
    search: 'Search',
    guides: 'Guides',
    legal: 'Legal',
    allRights: 'All rights reserved.',
    footerNote: 'Providing verified, official public guide information. Not affiliated with any government office.',
    siteDescription: SITE_DESCRIPTION,
    popularServices: 'Popular Services',
    popularServicesText: 'Select a service category below to view detailed, verified guides on required documents, fee structures, and application procedures.',
    recentlyUpdated: 'Recently Updated Guides',
    recentlyUpdatedText: 'Stay informed with the latest procedures, fee schedules, and requirements for Bangladesh public services.',
    whyTrust: 'Why Trust Tottho?',
    whyTrustText: 'We provide verified, up-to-date guide information, ensuring you never run into unexpected issues at government desks.',
    officialSourced: 'Official Sourced Only',
    officialSourcedText: 'We never crowdsource our guide materials. Every step is curated directly from official government portals and gazettes.',
    plainLanguage: 'Plain English Structure',
    plainLanguageText: 'We translate convoluted jargon into step-by-step numbered instructions that are easy to follow and act on.',
    manuallyReviewed: 'Manually Reviewed',
    manuallyReviewedText: 'All guides undergo revision cycles as regulations evolve. No cold-starts, no outdated instructions.',
    heroTitle: 'Government Processes Made Simple',
    heroText: 'Step-by-step guides for passports, driving licenses, NID services, birth certificates, and e-TIN registration.',
    searchPlaceholder: 'Search services (e.g. Passport renewal, NID correction)...',
    popular: 'Popular:',
    readGuide: 'Read Guide',
    cost: 'Cost',
    time: 'Time',
    searchServices: 'Search Services',
    searchTitle: 'Search Government Services',
    searchText: 'Search our database of step-by-step guides using keywords, titles, or service categories.',
    noGuides: 'No guides available for this category yet. Guides will be posted soon.',
    categorySuffix: 'Guides',
    quickSummary: 'Guide Quick Summary',
    estimatedCost: 'Estimated Cost',
    processingTime: 'Processing Time',
    difficulty: 'Difficulty',
    requirementsOverview: 'Requirements Overview',
    requirementsText: 'Make sure you check the required documents list and print this guide for offline use. This process does not require complex agent facilitation.',
    keyMetrics: 'Key Metrics',
    printGuide: 'Print Guide',
    banglaOverview: 'Bangla Overview',
    englishDetails: 'Detailed English Guide',
    switchTo: 'বাংলা',
  },
  bn: {
    badge: 'বাংলা',
    home: 'হোম',
    services: 'সেবা',
    about: 'পরিচিতি',
    search: 'খুঁজুন',
    guides: 'গাইড',
    legal: 'আইনি তথ্য',
    allRights: 'সর্বস্বত্ব সংরক্ষিত।',
    footerNote: 'সরকারি তথ্যসূত্রভিত্তিক যাচাই করা গাইড। এটি কোনো সরকারি অফিসের সঙ্গে সংশ্লিষ্ট নয়।',
    siteDescription: 'বাংলাদেশের সরকারি কাজগুলো সহজ ভাষায়, ধাপে ধাপে বুঝিয়ে দেওয়া গাইড।',
    popularServices: 'জনপ্রিয় সেবা',
    popularServicesText: 'যে সেবাটি দরকার সেটি বেছে নিন। প্রয়োজনীয় কাগজপত্র, ফি এবং আবেদন পদ্ধতি সহজভাবে দেখানো আছে।',
    recentlyUpdated: 'সাম্প্রতিক আপডেট',
    recentlyUpdatedText: 'সরকারি সেবার নিয়ম, ফি ও প্রয়োজনীয় কাগজপত্র বদলালে এখানে হালনাগাদ তথ্য পাবেন।',
    whyTrust: 'Tottho কেন ভরসাযোগ্য?',
    whyTrustText: 'আমরা সরকারি উৎস দেখে তথ্য সাজাই, যাতে অফিসে গিয়ে অপ্রত্যাশিত সমস্যায় না পড়েন।',
    officialSourced: 'শুধু সরকারি উৎস',
    officialSourcedText: 'গাইডের তথ্য জনমত থেকে নয়; সরকারি পোর্টাল, নোটিশ ও নির্দেশনা দেখে সাজানো।',
    plainLanguage: 'সহজ বাংলা ভাষা',
    plainLanguageText: 'জটিল দাপ্তরিক ভাষা ভেঙে করণীয় ধাপে ধাপে লেখা হয়েছে।',
    manuallyReviewed: 'মানুষের হাতে যাচাই',
    manuallyReviewedText: 'নিয়ম বদলালে গাইডগুলো হাতে যাচাই করে হালনাগাদ করার জন্য তৈরি।',
    heroTitle: 'সরকারি কাজ এখন সহজ',
    heroText: 'পাসপোর্ট, ড্রাইভিং লাইসেন্স, এনআইডি, জন্ম নিবন্ধন ও ই-টিআইএনের জন্য সহজ ধাপে ধাপে গাইড।',
    searchPlaceholder: 'সেবা খুঁজুন, যেমন পাসপোর্ট নবায়ন বা এনআইডি সংশোধন...',
    popular: 'জনপ্রিয়:',
    readGuide: 'গাইড পড়ুন',
    cost: 'খরচ',
    time: 'সময়',
    searchServices: 'সেবা খুঁজুন',
    searchTitle: 'সরকারি সেবা খুঁজুন',
    searchText: 'শিরোনাম, বিষয় বা সেবার ধরন লিখে ধাপে ধাপে গাইড খুঁজুন।',
    noGuides: 'এই বিভাগে এখনো কোনো গাইড নেই। শিগগিরই যোগ করা হবে।',
    categorySuffix: 'গাইড',
    quickSummary: 'সংক্ষেপে জানা দরকার',
    estimatedCost: 'আনুমানিক খরচ',
    processingTime: 'প্রক্রিয়ার সময়',
    difficulty: 'কঠিনতা',
    requirementsOverview: 'প্রস্তুতি সংক্ষেপ',
    requirementsText: 'আবেদন করার আগে প্রয়োজনীয় কাগজপত্র, ফি এবং অফিসে যাওয়ার ধাপ মিলিয়ে নিন।',
    keyMetrics: 'মূল তথ্য',
    printGuide: 'গাইড প্রিন্ট করুন',
    banglaOverview: 'বাংলা সারাংশ',
    englishDetails: 'বিস্তারিত ইংরেজি গাইড',
    switchTo: 'English',
  },
} as const;

export const categoryBn: Record<string, { name: string; description: string }> = {
  passport: {
    name: 'পাসপোর্ট সেবা',
    description: 'নতুন পাসপোর্ট, নবায়ন, ফি, কাগজপত্র এবং আবেদন অগ্রগতি বোঝার গাইড।',
  },
  'driving-license': {
    name: 'ড্রাইভিং লাইসেন্স',
    description: 'লার্নার লাইসেন্স, বিআরটিএ পরীক্ষা, স্মার্ট কার্ড লাইসেন্স এবং প্রয়োজনীয় কাগজপত্র।',
  },
  nid: {
    name: 'এনআইডি সেবা',
    description: 'জাতীয় পরিচয়পত্র নিবন্ধন, ডাউনলোড এবং তথ্য সংশোধনের সহজ নির্দেশনা।',
  },
  'birth-certificate': {
    name: 'জন্ম নিবন্ধন',
    description: 'জন্ম নিবন্ধন সংশোধন, যাচাই এবং অনলাইন আবেদন সম্পর্কিত গাইড।',
  },
  etin: {
    name: 'ই-টিআইএন',
    description: 'অনলাইনে টিআইএন নিবন্ধন, সার্টিফিকেট যাচাই এবং কর-সংক্রান্ত প্রস্তুতি।',
  },
};

export const guideBn: Record<string, { title: string; description: string; summary: string; steps: string[] }> = {
  'passport/how-to-apply-for-passport': {
    title: 'বাংলাদেশে ই-পাসপোর্টের জন্য আবেদন করার নিয়ম',
    description: 'অনলাইন ফরম, ফি, প্রয়োজনীয় কাগজপত্র এবং বায়োমেট্রিক এনরোলমেন্টসহ নতুন ই-পাসপোর্টের সহজ গাইড।',
    summary: 'নতুন ই-পাসপোর্টের জন্য আগে অনলাইনে আবেদন করতে হবে, তারপর ফি পরিশোধ করে নির্ধারিত পাসপোর্ট অফিসে বায়োমেট্রিক দিতে হবে। নাম, জন্মতারিখ ও অভিভাবকের তথ্য এনআইডি বা জন্ম নিবন্ধনের সঙ্গে মিল থাকা খুব জরুরি।',
    steps: ['এনআইডি বা অনলাইন যাচাইযোগ্য জন্ম নিবন্ধন প্রস্তুত রাখুন।', 'epassport.gov.bd-এ অ্যাকাউন্ট খুলে সঠিক আঞ্চলিক পাসপোর্ট অফিস বেছে নিন।', 'ফরম পূরণ শেষে পাসপোর্টের মেয়াদ ও পৃষ্ঠা সংখ্যা অনুযায়ী ফি দিন।', 'অ্যাপয়েন্টমেন্ট স্লিপ, পেমেন্ট রসিদ ও কাগজপত্র নিয়ে বায়োমেট্রিক দিতে যান।'],
  },
  'passport/how-to-renew-passport': {
    title: 'বাংলাদেশে পাসপোর্ট নবায়নের নিয়ম',
    description: 'পুরোনো পাসপোর্ট নবায়ন, অনলাইন আবেদন, ফি এবং অফিসে জমা দেওয়ার ধাপ।',
    summary: 'পাসপোর্টের মেয়াদ শেষ হওয়ার আগে বা শেষ হলে নবায়নের আবেদন করা যায়। পুরোনো পাসপোর্টের তথ্যের সঙ্গে নতুন আবেদন মিলিয়ে পূরণ করুন; ব্যক্তিগত তথ্য বদলালে প্রমাণপত্র লাগতে পারে।',
    steps: ['পুরোনো পাসপোর্টের তথ্য দেখে অনলাইন আবেদন পূরণ করুন।', 'তথ্য পরিবর্তন থাকলে এনআইডি বা সংশ্লিষ্ট প্রমাণপত্র প্রস্তুত রাখুন।', 'নির্ধারিত ফি পরিশোধ করে অ্যাপয়েন্টমেন্ট নিন।', 'পুরোনো পাসপোর্ট ও রসিদ নিয়ে অফিসে জমা দিন।'],
  },
  'driving-license/how-to-apply-for-driving-license': {
    title: 'বাংলাদেশে ড্রাইভিং লাইসেন্সের জন্য আবেদন',
    description: 'লার্নার লাইসেন্স, মেডিকেল সার্টিফিকেট, বিআরটিএ পরীক্ষা এবং স্মার্ট কার্ড লাইসেন্সের ধাপ।',
    summary: 'স্থায়ী ড্রাইভিং লাইসেন্সের আগে সাধারণত লার্নার লাইসেন্স নিতে হয়। এরপর প্রশিক্ষণ/প্রস্তুতি, মেডিকেল সার্টিফিকেট এবং বিআরটিএ পরীক্ষার ধাপ শেষ করতে হয়।',
    steps: ['লার্নার লাইসেন্স এবং প্রয়োজনীয় পরিচয়পত্র প্রস্তুত করুন।', 'মেডিকেল ফিটনেস সার্টিফিকেট সংগ্রহ করুন।', 'বিআরটিএ নির্ধারিত পরীক্ষায় অংশ নিন।', 'পরীক্ষা পাসের পর স্মার্ট কার্ড লাইসেন্সের আবেদন সম্পন্ন করুন।'],
  },
  'driving-license/how-to-get-learner-license': {
    title: 'লার্নার ড্রাইভিং লাইসেন্স নেওয়ার নিয়ম',
    description: 'বিআরটিএ অনলাইন আবেদন, ফি, কাগজপত্র এবং পরীক্ষার প্রস্তুতির সহজ নির্দেশনা।',
    summary: 'লার্নার লাইসেন্স হলো ড্রাইভিং লাইসেন্স পাওয়ার প্রথম ধাপ। আবেদনকারীর পরিচয়, বয়স ও মেডিকেল তথ্য ঠিকভাবে জমা দিতে হয়।',
    steps: ['বিআরটিএ সেবা পোর্টালে আবেদন শুরু করুন।', 'এনআইডি, ছবি ও মেডিকেল তথ্য প্রস্তুত রাখুন।', 'ফি পরিশোধ করে আবেদন জমা দিন।', 'লার্নার কার্ড/অনুমতিপত্র সংগ্রহ করে পরীক্ষার প্রস্তুতি নিন।'],
  },
  'nid/how-to-apply-for-nid': {
    title: 'নতুন এনআইডির জন্য আবেদন',
    description: 'ভোটার নিবন্ধন, প্রয়োজনীয় কাগজপত্র এবং জাতীয় পরিচয়পত্র পাওয়ার ধাপ।',
    summary: '১৮ বছর বা যোগ্য বয়স হলে ভোটার নিবন্ধনের মাধ্যমে এনআইডির প্রক্রিয়া শুরু হয়। জন্ম নিবন্ধন, ঠিকানা ও পারিবারিক তথ্য মিলিয়ে জমা দেওয়া জরুরি।',
    steps: ['জন্ম নিবন্ধন, শিক্ষাগত/ঠিকানার প্রমাণ এবং অভিভাবকের তথ্য প্রস্তুত করুন।', 'নির্বাচন কমিশনের নির্ধারিত নিবন্ধন প্রক্রিয়ায় অংশ নিন।', 'ছবি, আঙুলের ছাপ ও স্বাক্ষর দিন।', 'তথ্য যাচাই শেষে এনআইডি নম্বর বা কার্ড সংগ্রহ করুন।'],
  },
  'nid/how-to-correct-nid': {
    title: 'এনআইডি তথ্য সংশোধনের নিয়ম',
    description: 'নাম, জন্মতারিখ, ঠিকানা বা অন্যান্য তথ্য সংশোধনের আবেদন ও প্রমাণপত্রের গাইড।',
    summary: 'এনআইডির তথ্য ভুল থাকলে সংশোধনের জন্য অনলাইনে আবেদন করা যায়। যে তথ্য বদলাবেন, তার পক্ষে নির্ভরযোগ্য প্রমাণপত্র দিতে হবে।',
    steps: ['NID সেবা পোর্টালে লগইন করে সংশোধন ধরন বেছে নিন।', 'সংশোধনের পক্ষে জন্ম সনদ, শিক্ষা সনদ বা অন্য প্রমাণ আপলোড করুন।', 'প্রযোজ্য ফি পরিশোধ করুন।', 'আবেদনের অবস্থা নিয়মিত দেখে প্রয়োজন হলে অতিরিক্ত কাগজ দিন।'],
  },
  'birth-certificate/how-to-correct-birth-certificate': {
    title: 'জন্ম নিবন্ধন সংশোধনের নিয়ম',
    description: 'জন্ম নিবন্ধনের নাম, জন্মতারিখ, পিতা-মাতার তথ্য বা ঠিকানা সংশোধনের ধাপ।',
    summary: 'জন্ম নিবন্ধনের ভুল সংশোধনের জন্য অনলাইন আবেদন করতে হয় এবং সংশ্লিষ্ট ইউনিয়ন/পৌরসভা/সিটি করপোরেশন অফিসে যাচাই হতে পারে।',
    steps: ['অনলাইন জন্ম নিবন্ধন পোর্টালে সংশোধনের আবেদন শুরু করুন।', 'সংশোধনের কারণ ও প্রমাণপত্র যুক্ত করুন।', 'প্রয়োজনে স্থানীয় নিবন্ধক অফিসে কাগজপত্র দেখান।', 'অনুমোদনের পর সংশোধিত সনদ ডাউনলোড বা সংগ্রহ করুন।'],
  },
  'etin/how-to-register-etin': {
    title: 'ই-টিআইএন নিবন্ধনের নিয়ম',
    description: 'অনলাইনে করদাতা শনাক্তকরণ নম্বর নেওয়ার জন্য প্রয়োজনীয় তথ্য ও ধাপ।',
    summary: 'ই-টিআইএন নিবন্ধন অনলাইনে করা যায়। এনআইডি, মোবাইল নম্বর এবং কর অঞ্চল-সংক্রান্ত তথ্য ঠিকভাবে দিলে সার্টিফিকেট তৈরি হয়।',
    steps: ['NBR/e-TIN পোর্টালে অ্যাকাউন্ট তৈরি করুন।', 'এনআইডি, মোবাইল নম্বর এবং ব্যক্তিগত তথ্য দিন।', 'পেশা ও কর অঞ্চল সম্পর্কিত তথ্য পূরণ করুন।', 'তথ্য যাচাই করে ই-টিআইএন সার্টিফিকেট ডাউনলোড করুন।'],
  },
};

export function getCategoryText(slug: string, locale: Locale) {
  const category = CATEGORIES.find((cat) => cat.slug === slug);
  if (locale === 'bn' && categoryBn[slug]) return categoryBn[slug];
  return {
    name: category?.name || slug,
    description: category?.description || slug,
  };
}

export function getGuideKey(guide: Guide) {
  return `${guide.category}/${guide.slug}`;
}

export function getGuideText(guide: Guide, locale: Locale) {
  const bn = guideBn[getGuideKey(guide)];
  if (locale === 'bn' && bn) return bn;
  return {
    title: guide.frontmatter.title,
    description: guide.frontmatter.description,
    summary: guide.frontmatter.description,
    steps: [],
  };
}
