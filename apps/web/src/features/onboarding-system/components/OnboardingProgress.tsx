import { cn } from '@/lib/cn';
import type { OnboardingStep } from '@/types/onboarding';

type OnboardingProgressProps = {
  steps: OnboardingStep[];
  activeIndex: number;
};

export function OnboardingProgress({ steps, activeIndex }: OnboardingProgressProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.22em] text-muted">
        <span>Setup progress</span>
        <span>
          {activeIndex + 1}/{steps.length}
        </span>
      </div>
      <div className="flex gap-2">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={cn(
              'h-2 flex-1 rounded-full transition-colors',
              index < activeIndex ? 'bg-primary' : index === activeIndex ? 'bg-primary/70' : 'bg-surfaceStrong',
            )}
            aria-hidden="true"
          />
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-3 xl:grid-cols-9">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={cn(
              'rounded-2xl border px-3 py-2 text-[11px] leading-5 transition-colors',
              index === activeIndex
                ? 'border-primary/20 bg-primary/10 text-primary'
                : index < activeIndex
                  ? 'border-success/20 bg-success/8 text-success'
                  : 'border-border bg-surface text-muted',
            )}
          >
            <div className="font-semibold">{step.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
