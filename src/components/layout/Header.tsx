'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X, ChevronDown } from 'lucide-react';
import { SITE_NAME, CATEGORIES } from '@/lib/constants';
import { getCategoryText, getLocaleFromPath, localizedPath, switchLocalePath, ui } from '@/lib/i18n';


export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);
  const copy = ui[locale];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-200 border-b no-print ${
      isScrolled 
        ? 'bg-white/80 backdrop-blur-md border-neutral-200 shadow-sm' 
        : 'bg-white border-neutral-100'
    }`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo Section */}
          <div className="flex items-center">
            <Link href={localizedPath(locale, '/')} className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-black">
              <span className="bg-black text-white px-2 py-0.5 rounded font-bold text-lg font-mono">T</span>
              <span>{SITE_NAME}</span>
              <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-400 bg-neutral-100 px-1.5 py-0.5 rounded ml-1.5 hidden sm:inline-block">{copy.badge}</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href={localizedPath(locale, '/')} 
              className={`text-sm font-medium hover:text-black transition-colors ${
                pathname === '/' ? 'text-black font-semibold' : 'text-neutral-600'
              }`}
            >
              {copy.home}
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-neutral-600 hover:text-black transition-colors py-2 cursor-pointer">
                {copy.services}
                <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </button>
              
              <div className="absolute top-full right-1/2 translate-x-1/2 mt-1 w-64 origin-top-right rounded-md border border-neutral-200 bg-white p-2 shadow-lg ring-1 ring-black/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
                {CATEGORIES.map((category) => (
                  <Link
                    key={category.slug}
                    href={localizedPath(locale, `/guides/${category.slug}`)}
                    className="block rounded-md px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-black transition-colors"
                  >
                    <div className="font-semibold">{getCategoryText(category.slug, locale).name}</div>
                    <div className="text-xs text-neutral-400 truncate">{getCategoryText(category.slug, locale).description}</div>
                  </Link>
                ))}
              </div>
            </div>

            <Link 
              href={localizedPath(locale, '/about')} 
              className={`text-sm font-medium hover:text-black transition-colors ${
                pathname === '/about' ? 'text-black font-semibold' : 'text-neutral-600'
              }`}
            >
              {copy.about}
            </Link>
          </nav>

          {/* Search Trigger and Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => window.location.href = localizedPath(locale, '/search')}
              className="flex items-center justify-center p-2 text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-md transition-all cursor-pointer"
              aria-label="Open Search"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link
              href={switchLocalePath(pathname, locale === 'bn' ? 'en' : 'bn')}
              className="hidden sm:inline-flex rounded-md border border-neutral-200 px-2.5 py-1.5 text-xs font-mono font-bold text-neutral-600 hover:border-black hover:text-black"
            >
              {copy.switchTo}
            </Link>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center justify-center p-2 text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-md md:hidden transition-all cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden border-b border-neutral-200 bg-white">
          <div className="space-y-1 px-4 py-4 pb-6">
            <Link
              href={localizedPath(locale, '/')}
              onClick={() => setIsOpen(false)}
              className={`block rounded-md px-3 py-2 text-base font-medium hover:bg-neutral-50 hover:text-black ${
                pathname === '/' ? 'bg-neutral-50 text-black font-semibold' : 'text-neutral-600'
              }`}
            >
              {copy.home}
            </Link>
            
            <div className="px-3 py-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">{copy.services}</div>
              <div className="grid grid-cols-1 gap-1 pl-2 border-l border-neutral-100">
                {CATEGORIES.map((category) => (
                  <Link
                    key={category.slug}
                    href={localizedPath(locale, `/guides/${category.slug}`)}
                    onClick={() => setIsOpen(false)}
                    className={`block rounded-md px-3 py-1.5 text-sm font-medium hover:text-black ${
                      pathname === `/guides/${category.slug}` ? 'text-black font-semibold' : 'text-neutral-500'
                    }`}
                  >
                    {getCategoryText(category.slug, locale).name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href={localizedPath(locale, '/about')}
              onClick={() => setIsOpen(false)}
              className={`block rounded-md px-3 py-2 text-base font-medium hover:bg-neutral-50 hover:text-black ${
                pathname === '/about' ? 'bg-neutral-50 text-black font-semibold' : 'text-neutral-600'
              }`}
            >
              {copy.about}
            </Link>
            <Link
              href={switchLocalePath(pathname, locale === 'bn' ? 'en' : 'bn')}
              onClick={() => setIsOpen(false)}
              className="block rounded-md px-3 py-2 text-base font-medium text-neutral-600 hover:bg-neutral-50 hover:text-black"
            >
              {copy.switchTo}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
