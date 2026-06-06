'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_NAME, SITE_DESCRIPTION, CATEGORIES, LEGAL_LINKS } from '@/lib/constants';
import { getCategoryText, getLocaleFromPath, localizedPath, ui } from '@/lib/i18n';

export default function Footer() {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);
  const copy = ui[locale];

  return (
    <footer className="bg-white border-t border-neutral-200 py-12 mt-auto no-print">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Description */}
          <div className="md:col-span-2 space-y-4">
            <Link href={localizedPath(locale, '/')} className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-black">
              <span className="bg-black text-white px-2 py-0.5 rounded font-bold text-lg font-mono">T</span>
              <span>{SITE_NAME}</span>
            </Link>
            <p className="text-sm text-neutral-500 max-w-sm leading-relaxed">
              {locale === 'bn' ? copy.siteDescription : SITE_DESCRIPTION}
            </p>
          </div>

          {/* Quick Links / Categories */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-black mb-4">{copy.guides}</h3>
            <ul className="space-y-2.5">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link 
                    href={localizedPath(locale, `/guides/${category.slug}`)} 
                    className="text-sm text-neutral-600 hover:text-black transition-colors"
                  >
                    {getCategoryText(category.slug, locale).name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal / Site Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-black mb-4">{copy.legal}</h3>
            <ul className="space-y-2.5">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={localizedPath(locale, link.href)} 
                    className="text-sm text-neutral-600 hover:text-black transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link 
                  href={localizedPath(locale, '/about')} 
                  className="text-sm text-neutral-600 hover:text-black transition-colors"
                >
                  {copy.about}
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright section */}
        <div className="border-t border-neutral-100 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400 font-mono">
          <div>
            &copy; {new Date().getFullYear()} {SITE_NAME}. {copy.allRights}
          </div>
          <div className="text-center sm:text-right">
            {copy.footerNote}
          </div>
        </div>
      </div>
    </footer>
  );
}
