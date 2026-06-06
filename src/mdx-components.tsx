import type { MDXComponents } from 'mdx/types';
import { StepByStep } from '@/components/guide/StepByStep';
import { DocumentChecklist } from '@/components/guide/DocumentChecklist';
import { CommonMistakes } from '@/components/guide/CommonMistakes';
import { FAQAccordion } from '@/components/guide/FAQAccordion';
import { SourcesSection } from '@/components/guide/SourcesSection';
import { AdPlaceholder } from '@/components/shared/AdPlaceholder';

const defaultComponents: MDXComponents = {
  // Override standard headings to add ids for anchors and look clean
  h2: ({ children }) => {
    const id = children?.toString().toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
    return (
      <h2 id={id} className="text-xl font-bold tracking-tight text-black mt-8 mb-4 border-b border-neutral-200 pb-2">
        {children}
      </h2>
    );
  },
  h3: ({ children }) => {
    const id = children?.toString().toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
    return (
      <h3 id={id} className="text-lg font-semibold tracking-tight text-neutral-900 mt-6 mb-3">
        {children}
      </h3>
    );
  },
  p: ({ children }) => (
    <p className="leading-7 text-neutral-800 my-4">
      {children}
    </p>
  ),
  // Expose custom components
  StepByStep,
  DocumentChecklist,
  CommonMistakes,
  FAQAccordion,
  SourcesSection,
  AdPlaceholder,
};

export function getMDXComponents(components: MDXComponents = {}): MDXComponents {
  return {
    ...defaultComponents,
    ...components,
  };
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return getMDXComponents(components);
}
