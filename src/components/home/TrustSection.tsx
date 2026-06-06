import { ShieldAlert, BookOpen, Sparkles } from 'lucide-react';

export default function TrustSection() {
  return (
    <section className="py-16 bg-neutral-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="font-display text-2xl font-bold tracking-tight text-black sm:text-3xl">
            Why Trust Tottho?
          </h2>
          <p className="text-sm text-neutral-500 leading-relaxed">
            We provide verified, up-to-date guide information, ensuring you never run into unexpected issues at government desks.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Pillar 1: Official Sourced */}
          <div className="flex flex-col items-center text-center p-6 bg-white border border-neutral-200 rounded-md">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-100 bg-neutral-50 text-black shadow-sm mb-4">
              <ShieldAlert className="h-5 w-5" />
            </span>
            <h3 className="text-base font-bold text-black font-display mb-2">
              Official Sourced Only
            </h3>
            <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
              We never crowdsource our guide materials. Every step is curated directly from official government portals and gazettes.
            </p>
          </div>

          {/* Pillar 2: Plain Language */}
          <div className="flex flex-col items-center text-center p-6 bg-white border border-neutral-200 rounded-md">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-100 bg-neutral-50 text-black shadow-sm mb-4">
              <BookOpen className="h-5 w-5" />
            </span>
            <h3 className="text-base font-bold text-black font-display mb-2">
              Plain English Structure
            </h3>
            <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
              We translate convoluted jargon into step-by-step numbered instructions that are easy to follow and act on.
            </p>
          </div>

          {/* Pillar 3: Hand-Curated Updates */}
          <div className="flex flex-col items-center text-center p-6 bg-white border border-neutral-200 rounded-md">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-100 bg-neutral-50 text-black shadow-sm mb-4">
              <Sparkles className="h-5 w-5" />
            </span>
            <h3 className="text-base font-bold text-black font-display mb-2">
              Manually Reviewed
            </h3>
            <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
              All guides undergo revision cycles as regulations evolve. No cold-starts, no outdated instructions.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
