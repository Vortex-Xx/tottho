import { ChevronRight } from 'lucide-react';

interface FAQ {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  faqs: FAQ[];
}

export function FAQAccordion({ faqs }: FAQAccordionProps) {
  if (!faqs || faqs.length === 0) return null;

  // Generate FAQ JSON-LD Schema
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="my-8">
      {/* FAQ Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />
      
      <h3 className="text-lg font-bold text-black font-display tracking-tight mb-4 border-b border-neutral-100 pb-2">
        Frequently Asked Questions
      </h3>
      
      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <details 
            key={index} 
            className="group border border-neutral-200 rounded-md bg-white [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex items-center justify-between gap-4 p-4 font-semibold text-sm text-black cursor-pointer hover:bg-neutral-50 focus:outline-none transition-colors select-none">
              <span className="font-display pr-4">{faq.question}</span>
              <ChevronRight className="h-4 w-4 shrink-0 text-neutral-400 transition-transform group-open:rotate-90" />
            </summary>
            <div className="border-t border-neutral-100 p-4 text-sm text-neutral-600 leading-relaxed max-w-prose">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
