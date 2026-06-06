import { ExternalLink, ShieldCheck } from 'lucide-react';

interface Source {
  title: string;
  url: string;
}

interface SourcesSectionProps {
  sources: Source[];
}

export function SourcesSection({ sources }: SourcesSectionProps) {
  if (!sources || sources.length === 0) return null;

  return (
    <div className="my-8 border border-neutral-200 p-6 rounded-md bg-neutral-50/50">
      <div className="flex items-center gap-2 mb-4">
        <ShieldCheck className="h-5 w-5 text-neutral-800 shrink-0" />
        <h3 className="text-sm font-bold uppercase tracking-wider text-black font-display">
          Verified Information Sources
        </h3>
      </div>
      <p className="text-xs text-neutral-500 mb-4 leading-relaxed max-w-prose">
        This guide is compiled using direct instructions from the following official government sources. Always cross-reference coordinates before submission.
      </p>
      <ul className="space-y-2.5">
        {sources.map((source, index) => (
          <li key={index}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-black underline underline-offset-4 hover:opacity-70 transition-opacity"
            >
              {source.title}
              <ExternalLink className="h-3 w-3 shrink-0 text-neutral-400" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
