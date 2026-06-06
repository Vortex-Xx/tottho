import { DollarSign, Clock, BarChart } from 'lucide-react';
import { Locale, ui } from '@/lib/i18n';

interface QuickSummaryProps {
  cost: string;
  time: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  locale?: Locale;
}

export function QuickSummary({ cost, time, difficulty, locale = 'en' }: QuickSummaryProps) {
  const copy = ui[locale];

  return (
    <div className="my-6 border-2 border-black p-5 rounded-md bg-white">
      <h3 className="text-xs font-bold uppercase tracking-widest text-black mb-4 font-mono">
        {copy.quickSummary}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        
        {/* Cost */}
        <div className="flex items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-neutral-200 bg-neutral-50 text-black shadow-sm">
            <DollarSign className="h-4 w-4" />
          </span>
          <div className="space-y-0.5">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 font-mono">
              {copy.estimatedCost}
            </span>
            <span className="block text-sm font-semibold text-black">
              {cost}
            </span>
          </div>
        </div>

        {/* Time */}
        <div className="flex items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-neutral-200 bg-neutral-50 text-black shadow-sm">
            <Clock className="h-4 w-4" />
          </span>
          <div className="space-y-0.5">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 font-mono">
              {copy.processingTime}
            </span>
            <span className="block text-sm font-semibold text-black">
              {time}
            </span>
          </div>
        </div>

        {/* Difficulty */}
        <div className="flex items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-neutral-200 bg-neutral-50 text-black shadow-sm">
            <BarChart className="h-4 w-4" />
          </span>
          <div className="space-y-0.5">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 font-mono">
              {copy.difficulty}
            </span>
            <span className="block text-sm font-semibold text-black">
              {difficulty}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
export default QuickSummary;
