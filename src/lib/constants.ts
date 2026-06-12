import { Category } from './types';

export const SITE_NAME = 'Tottho';
export const SITE_URL = 'https://tottho.pages.dev';
export const SITE_DESCRIPTION = 'Confusing Bangladesh government processes, simplified into clear, step-by-step, trustworthy guides.';

export const CATEGORIES: Category[] = [
  {
    name: 'Passport Services',
    slug: 'passport',
    icon: 'FileText',
    description: 'Apply for a new passport, renew your current one, track application status, and calculate fees.'
  },
  {
    name: 'Driving License',
    slug: 'driving-license',
    icon: 'Car',
    description: 'Learn how to get a learner permit, prepare for the BRTA driving test, and apply for a smart card license.'
  },
  {
    name: 'NID Services',
    slug: 'nid',
    icon: 'Contact',
    description: 'Register for a new National Identity card, download your smart card, and correct information online.'
  },
  {
    name: 'Birth Certificate',
    slug: 'birth-certificate',
    icon: 'FileSpreadsheet',
    description: 'Register a birth, search for certificates, correction procedures, and verify online.'
  },
  {
    name: 'e-TIN Registration',
    slug: 'etin',
    icon: 'BadgePercent',
    description: 'Register for an electronic Taxpayer Identification Number, verify TIN certificate, and file returns.'
  }
];

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'All Services', href: '/search' },
  { label: 'About Us', href: '/about' }
];

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Disclaimer', href: '/disclaimer' }
];
