import Link from 'next/link';
import { Calendar, Tag } from 'lucide-react';
import { Locale, localizedPath } from '@/lib/i18n';

interface GuideHeaderProps {
  title: string;
  lastUpdated: string;
  categoryName: string;
  categorySlug: string;
  locale?: Locale;
}

export function GuideHeader({ title, lastUpdated, categoryName, categorySlug, locale = 'en' }: GuideHeaderProps) {
  // Format date nicely e.g. June 2026
  const formatDate = (dateString: string) => {
    try {
      const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateString).toLocaleDateString('en-US', options);
    } catch {
      return dateString;
    }
  };

  return (
    <div className="border-b border-neutral-200 pb-6 mb-6">
      {/* Category Link */}
      <Link 
        href={localizedPath(locale, `/guides/${categorySlug}`)}
        className="inline-flex items-center gap-1 text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-500 hover:text-black mb-3 transition-colors"
      >
        <Tag className="h-3 w-3" />
        {categoryName}
      </Link>

      {/* Main Heading */}
      <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-black leading-tight mb-4">
        {title}
      </h1>

      {/* Meta Indicators */}
      <div className="flex flex-wrap gap-4 text-xs font-mono text-neutral-400">
        <span className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          {locale === 'bn' ? 'সর্বশেষ আপডেট' : 'Last Updated'}: <span className="text-neutral-600 font-semibold">{formatDate(lastUpdated)}</span>
        </span>
        <span className="hidden sm:inline text-neutral-200">|</span>
        <span className="bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wide">
          {locale === 'bn' ? 'যাচাই করা গাইড' : 'Verified Guide'}
        </span>
      </div>
    </div>
  );
}
export default GuideHeader;
