import Link from 'next/link';
import * as Icons from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import type { ComponentType } from 'react';
import { Locale, localizedPath } from '@/lib/i18n';

interface ServiceCardProps {
  name: string;
  slug: string;
  iconName: string;
  description: string;
  guideCount?: number;
  locale?: Locale;
}

export function ServiceCard({ name, slug, iconName, description, guideCount = 0, locale = 'en' }: ServiceCardProps) {
  // Dynamically resolve icon or fallback to FileText
  const iconMap = Icons as unknown as Record<string, ComponentType<LucideProps>>;
  const LucideIcon = iconMap[iconName] || Icons.FileText;

  return (
    <Link 
      href={localizedPath(locale, `/guides/${slug}`)}
      className="group block border border-neutral-200 p-6 rounded-md hover:border-black transition-all bg-white shadow-sm hover:shadow-md"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-black shadow-sm group-hover:bg-black group-hover:text-white transition-all">
          <LucideIcon className="h-5 w-5" />
        </span>
        {guideCount > 0 && (
          <span className="text-[10px] font-mono font-bold text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">
            {guideCount} {locale === 'bn' ? 'গাইড' : guideCount === 1 ? 'guide' : 'guides'}
          </span>
        )}
      </div>
      <h3 className="text-base font-bold text-black group-hover:underline decoration-1 underline-offset-4 font-display mb-2">
        {name}
      </h3>
      <p className="text-sm text-neutral-500 leading-relaxed line-clamp-3">
        {description}
      </p>
    </Link>
  );
}
export default ServiceCard;
