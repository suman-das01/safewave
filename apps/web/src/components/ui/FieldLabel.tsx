import type { LabelHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type FieldLabelProps = LabelHTMLAttributes<HTMLLabelElement> & {
  hint?: ReactNode;
};

export function FieldLabel({ className, hint, children, ...props }: FieldLabelProps) {
  return (
    <label className={cn('flex items-baseline justify-between gap-3 text-sm font-semibold text-text', className)} {...props}>
      <span>{children}</span>
      {hint ? <span className="text-xs font-medium text-muted">{hint}</span> : null}
    </label>
  );
}
