import { Check } from 'lucide-react';

interface DocumentChecklistProps {
  documents: string[];
}

export function DocumentChecklist({ documents }: DocumentChecklistProps) {
  if (!documents || documents.length === 0) return null;

  return (
    <div className="my-6 border border-neutral-200 bg-neutral-50 p-6 rounded-md">
      <h3 className="text-sm font-bold uppercase tracking-wider text-black mb-4 font-display">
        Required Documents Checklist
      </h3>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {documents.map((doc, index) => (
          <li key={index} className="flex items-start gap-2.5 text-sm text-neutral-700 leading-tight">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white text-black mt-0.5 shadow-sm">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span className="pt-0.5">{doc}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
