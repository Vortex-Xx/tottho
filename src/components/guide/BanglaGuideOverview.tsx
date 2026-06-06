import { CheckCircle } from 'lucide-react';

interface BanglaGuideOverviewProps {
  title: string;
  summary: string;
  steps: string[];
}

export default function BanglaGuideOverview({ title, summary, steps }: BanglaGuideOverviewProps) {
  return (
    <section className="my-6 border border-neutral-200 bg-neutral-50/70 p-6 rounded-md">
      <p className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 mb-2">
        বাংলা সারাংশ
      </p>
      <h2 className="font-display text-xl font-bold text-black mb-3">
        {title}
      </h2>
      <p className="text-sm leading-7 text-neutral-700">
        {summary}
      </p>
      <div className="mt-5 space-y-3">
        <h3 className="text-sm font-bold text-black">করণীয় ধাপ</h3>
        <ol className="space-y-2">
          {steps.map((step, index) => (
            <li key={step} className="flex gap-3 text-sm leading-6 text-neutral-700">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-black text-[11px] font-bold text-white">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-5 flex items-start gap-2 rounded-md border border-neutral-200 bg-white p-3 text-xs leading-5 text-neutral-500">
        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-neutral-700" />
        <p>
          এটি হাতে লেখা বাংলা সহায়িকা। ফি, কাগজপত্র বা নিয়ম বদলাতে পারে, তাই আবেদন জমা দেওয়ার আগে অফিসিয়াল উৎস মিলিয়ে নিন।
        </p>
      </div>
    </section>
  );
}
