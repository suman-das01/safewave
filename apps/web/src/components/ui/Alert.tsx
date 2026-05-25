import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type AlertTone = 'neutral' | 'success' | 'warning' | 'danger';

type AlertProps = {
  tone?: AlertTone;
  title: ReactNode;
  description?: ReactNode;
};

const toneStyles: Record<AlertTone, string> = {
  neutral: 'border-border bg-surface text-text',
  success: 'border-success/20 bg-success/8 text-success',
  warning: 'border-warning/20 bg-warning/10 text-warning',
  danger: 'border-danger/20 bg-danger/10 text-danger',
};

export function Alert({ tone = 'neutral', title, description }: AlertProps) {
  return (
    <div className={cn('rounded-2xl border px-4 py-3 shadow-soft', toneStyles[tone])} role="status">
      <div className="text-sm font-semibold">{title}</div>
      {description ? <div className="mt-1 text-sm leading-6 opacity-90">{description}</div> : null}
    </div>
  );
}
