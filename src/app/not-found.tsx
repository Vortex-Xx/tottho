import Link from 'next/link';
import { HelpCircle, ArrowRight } from 'lucide-react';
import { SITE_NAME } from '@/lib/constants';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md w-full px-4 py-24 text-center space-y-6">
      
      {/* 404 graphic/icon */}
      <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-black shadow-sm mx-auto">
        <HelpCircle className="h-8 w-8" />
      </span>

      <div className="space-y-2">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-black">
          Page Not Found
        </h1>
        <p className="text-sm text-neutral-500 leading-relaxed max-w-xs mx-auto">
          The guide or page you are looking for might have been moved, renamed, or is currently undergoing a revision cycle.
        </p>
      </div>

      {/* Helper Links */}
      <div className="border border-neutral-200 rounded-md p-4 bg-white text-left space-y-3 shadow-sm">
        <div className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
          Try these destinations
        </div>
        <ul className="space-y-2 text-sm">
          <li>
            <Link href="/" className="inline-flex items-center gap-1.5 font-semibold text-black hover:underline underline-offset-2">
              Go to Homepage
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </li>
          <li>
            <Link href="/search" className="inline-flex items-center gap-1.5 font-semibold text-black hover:underline underline-offset-2">
              Browse All Services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </li>
        </ul>
      </div>

    </div>
  );
}
