import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { Guide } from '@/lib/types';
import { getGuideText, Locale, localizedPath, ui } from '@/lib/i18n';

interface GuideCardProps {
  guide: Guide;
  categoryName: string;
  locale?: Locale;
}

export function GuideCard({ guide, categoryName, locale = 'en' }: GuideCardProps) {
  const guideText = getGuideText(guide, locale);
  const copy = ui[locale];
  // Format last updated
  const formatDate = (dateString: string) => {
    try {
      const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short' };
      return new Date(dateString).toLocaleDateString('en-US', options);
    } catch {
      return dateString;
    }
  };

  return (
    <Link 
      href={localizedPath(locale, `/guides/${guide.category}/${guide.slug}`)}
      className="group block border border-neutral-200 p-6 rounded-md hover:border-black bg-white transition-all shadow-sm hover:shadow"
    >
      <div className="flex items-center justify-between gap-4 mb-3">
        <span className="bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider">
          {categoryName}
        </span>
        <span className="flex items-center gap-1 text-[10px] font-mono text-neutral-400">
          <Calendar className="h-3 w-3" />
          {formatDate(guide.frontmatter.lastUpdated)}
        </span>
      </div>

      <h3 className="text-base font-bold text-black group-hover:underline decoration-1 underline-offset-4 font-display tracking-tight mb-2">
        {guideText.title}
      </h3>
      
      <p className="text-sm text-neutral-500 line-clamp-2 leading-relaxed mb-4">
        {guideText.description}
      </p>

      <div className="flex items-center justify-between text-xs font-mono">
        <div className="flex gap-4 text-neutral-400">
          <span>{copy.cost}: <strong className="text-neutral-700">{guide.frontmatter.estimatedCost}</strong></span>
          <span>{copy.time}: <strong className="text-neutral-700">{guide.frontmatter.processingTime}</strong></span>
        </div>
        <span className="inline-flex items-center gap-1 font-bold text-black uppercase text-[10px] shrink-0">
          {copy.readGuide}
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
export default GuideCard;
