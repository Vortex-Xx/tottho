import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ClientLang from '@/components/ClientLang';
import './globals.css';
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s | ${SITE_NAME}`,
    default: `${SITE_NAME} বাংলা — সরকারি কাজ সহজ ভাষায়`,
  },
  description: 'বাংলাদেশের সরকারি কাজগুলো সহজ ভাষায়, ধাপে ধাপে বুঝিয়ে দেওয়া গাইড।',
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} বাংলা — সরকারি কাজ সহজ ভাষায়`,
    description: 'বাংলাদেশের সরকারি কাজগুলো সহজ ভাষায়, ধাপে ধাপে বুঝিয়ে দেওয়া গাইড।',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} বাংলা — সরকারি কাজ সহজ ভাষায়`,
    description: 'বাংলাদেশের সরকারি কাজগুলো সহজ ভাষায়, ধাপে ধাপে বুঝিয়ে দেওয়া গাইড।',
  },
  alternates: {
    canonical: '/',
    languages: {
      en: '/en',
      bn: '/',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-black font-sans selection:bg-neutral-200">
        <ClientLang />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-black focus:text-white focus:px-4 focus:py-2 focus:rounded focus:font-mono focus:text-xs"
        >
          Skip to content
        </a>

        <Header />

        <main id="main-content" className="flex-grow flex flex-col">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
