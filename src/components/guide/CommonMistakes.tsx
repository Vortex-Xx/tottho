import { AlertTriangle } from 'lucide-react';

interface Mistake {
  title: string;
  description: string;
}

interface CommonMistakesProps {
  mistakes: Mistake[];
}

export function CommonMistakes({ mistakes }: CommonMistakesProps) {
  if (!mistakes || mistakes.length === 0) return null;

  return (
    <div className="my-8 border border-amber-200 bg-amber-50/50 p-6 rounded-md">
      <div className="flex items-center gap-2 mb-4 text-amber-800">
        <AlertTriangle className="h-5 w-5 shrink-0" />
        <h3 className="text-sm font-bold uppercase tracking-wider font-display">
          Common Mistakes to Avoid
        </h3>
      </div>
      <div className="space-y-4">
        {mistakes.map((mistake, index) => (
          <div key={index} className="space-y-1 pl-4 border-l-2 border-amber-300">
            <h4 className="text-sm font-bold text-neutral-900">
              {mistake.title}
            </h4>
            <p className="text-xs text-neutral-600 leading-relaxed max-w-prose">
              {mistake.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
