'use client';

import { useState, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Fuse from 'fuse.js';
import { Search, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { SearchItem } from '@/lib/search';
import { CATEGORIES } from '@/lib/constants';
import { getCategoryText, getGuideText, Locale, localizedPath, ui } from '@/lib/i18n';
import { Guide } from '@/lib/types';

interface SearchContainerProps {
  items: SearchItem[];
  guides?: Guide[];
  locale?: Locale;
}

export default function SearchContainer({ items, guides = [], locale = 'en' }: SearchContainerProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const copy = ui[locale];

  // Get initial query from URL search parameters
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Set up Fuse.js
  const fuse = useMemo(() => {
    return new Fuse(items, {
      keys: ['title', 'description', 'category'],
      threshold: 0.35, // Balanced fuzzy matchmaking
      ignoreLocation: true,
    });
  }, [items]);

  // Filter and search items
  const results = useMemo(() => {
    let list = items;
    
    // 1. Apply Fuse.js query search
    if (query.trim()) {
      list = fuse.search(query.trim()).map(res => res.item);
    }
    
    // 2. Apply Category Filters
    if (selectedCategory !== 'all') {
      list = list.filter(item => item.category === selectedCategory);
    }
    
    return list;
  }, [items, query, selectedCategory, fuse]);

  // Update query params in URL
  const updateSearchUrl = (val: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (val) {
      params.set('q', val);
    } else {
      params.delete('q');
    }
    const nextUrl = params.toString() ? `${localizedPath(locale, '/search')}?${params.toString()}` : localizedPath(locale, '/search');
    router.replace(nextUrl);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    updateSearchUrl(val);
  };

  const getCategoryName = (slug: string) => {
    return getCategoryText(slug, locale).name || CATEGORIES.find(c => c.slug === slug)?.name || slug;
  };

  const getItemText = (item: SearchItem) => {
    const guide = guides.find((entry) => entry.category === item.category && entry.slug === item.slug);
    return guide ? getGuideText(guide, locale) : { title: item.title, description: item.description };
  };

  return (
    <div className="space-y-8">
      
      {/* Search Bar Input */}
      <div className="relative max-w-2xl">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
        <input
          type="text"
          placeholder={copy.searchPlaceholder}
          value={query}
          onChange={handleInputChange}
          className="w-full rounded-md border border-neutral-300 bg-white py-3.5 pl-12 pr-4 text-sm text-black placeholder-neutral-400 focus:border-black focus:outline-none transition-all shadow-sm"
          aria-label="Search guides"
        />
      </div>

      {/* Category Selection Filter Pills */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-200 pb-4">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-black text-white'
              : 'border border-neutral-200 text-neutral-500 hover:text-black hover:border-black'
          }`}
        >
          {locale === 'bn' ? 'সব গাইড' : 'All Guides'}
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => setSelectedCategory(cat.slug)}
            className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              selectedCategory === cat.slug
                ? 'bg-black text-white'
                : 'border border-neutral-200 text-neutral-500 hover:text-black hover:border-black'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Search Results Display */}
      {results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {results.map((item) => (
            <Link
              key={`${item.category}-${item.slug}`}
              href={localizedPath(locale, `/guides/${item.category}/${item.slug}`)}
              className="group block border border-neutral-200 p-6 rounded-md hover:border-black bg-white transition-all shadow-sm hover:shadow"
            >
              <div className="flex items-center gap-2 mb-2.5">
                <span className="bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider">
                {getCategoryName(item.category)}
              </span>
            </div>
            <h3 className="text-base font-bold text-black group-hover:underline decoration-1 underline-offset-4 font-display mb-1.5">
                {getItemText(item).title}
              </h3>
              <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed">
                {getItemText(item).description}
              </p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-neutral-200 rounded-md bg-neutral-50/50">
          <AlertCircle className="h-8 w-8 text-neutral-400 mb-3" />
          <h3 className="text-sm font-bold text-black font-display">{locale === 'bn' ? 'কোনো গাইড পাওয়া যায়নি' : 'No Guides Found'}</h3>
          <p className="text-xs text-neutral-400 mt-1 max-w-xs leading-relaxed">
            {locale === 'bn' ? 'অন্য শব্দ লিখে বা ভিন্ন সেবা বিভাগ বেছে আবার চেষ্টা করুন।' : 'Try adjusting your search keywords or checking a different service category.'}
          </p>
        </div>
      )}

    </div>
  );
}
