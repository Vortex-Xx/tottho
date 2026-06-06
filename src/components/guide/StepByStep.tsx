interface Step {
  title: string;
  description: string;
}

interface StepByStepProps {
  steps: Step[];
}

export function StepByStep({ steps }: StepByStepProps) {
  if (!steps || steps.length === 0) return null;

  return (
    <div className="my-8">
      <h3 className="sr-only">Step-by-Step Instructions</h3>
      <div className="relative border-l border-neutral-200 pl-6 ml-4 space-y-8 my-6">
        {steps.map((step, index) => (
          <div key={index} className="relative">
            {/* Step Number Circle */}
            <span className="absolute -left-[37px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-black text-[11px] font-mono font-bold text-white ring-4 ring-white">
              {index + 1}
            </span>
            <div className="space-y-1.5">
              <h4 className="text-base font-bold text-black font-display tracking-tight">
                {step.title}
              </h4>
              <p className="text-sm text-neutral-600 leading-relaxed max-w-prose">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
