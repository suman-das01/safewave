import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Surface({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rounded-2xl border border-border bg-surface transition-all duration-300 ease-out', className)} {...props} />;
}