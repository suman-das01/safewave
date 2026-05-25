import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
};

const badgeStyles: Record<NonNullable<BadgeProps['tone']>, string> = {
  neutral: 'border-border bg-surface text-muted',
  primary: 'border-primary/15 bg-primary/10 text-primary',
  success: 'border-success/15 bg-success/10 text-success',
  warning: 'border-warning/15 bg-warning/10 text-warning',
  danger: 'border-danger/15 bg-danger/10 text-danger',
};

export function Badge({ className, tone = 'neutral', ...props }: BadgeProps) {
  return <span className={cn('inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold', badgeStyles[tone], className)} {...props} />;
}
