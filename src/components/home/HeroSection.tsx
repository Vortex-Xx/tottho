'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export default function HeroSection() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push('/search');
    }
  };

  return (
    <section className="relative bg-white py-16 sm:py-24 border-b border-neutral-100">
      
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e5e5_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-6">
        
        {/* Main Headline */}
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-black leading-tight animate-[fadeIn_0.5s_ease-out]">
          Government Processes <br className="hidden sm:inline" /> Made Simple
        </h2>

        {/* Subheadline */}
        <p className="mx-auto max-w-2xl text-base sm:text-lg text-neutral-500 leading-relaxed font-sans">
          Step-by-step guides for passports, driving licenses, NID services, birth certificates, and e-TIN registration.
        </p>

        {/* Prominent Search Bar */}
        <form 
          onSubmit={handleSearchSubmit}
          className="mx-auto max-w-xl flex items-stretch gap-2 mt-8 animate-[slideUp_0.4s_ease-out]"
        >
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Search services (e.g. Passport renewal, NID correction)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-md border border-neutral-300 bg-white py-3.5 pl-12 pr-4 text-sm text-black placeholder-neutral-400 focus:border-black focus:outline-none transition-all shadow-sm"
              aria-label="Search government process guides"
            />
          </div>
          <button
            type="submit"
            className="rounded-md bg-black text-white px-6 py-3.5 text-sm font-mono font-bold hover:bg-neutral-900 focus:outline-none transition-colors shadow-sm select-none cursor-pointer"
          >
            Search
          </button>
        </form>

        {/* Popular searches suggestions */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-neutral-400 pt-2">
          <span>Popular:</span>
          {['Passport Renewal', 'Learner License', 'NID Correction', 'e-TIN'].map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => router.push(`/search?q=${encodeURIComponent(term)}`)}
              className="text-neutral-500 hover:text-black underline underline-offset-2 hover:opacity-80 cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
