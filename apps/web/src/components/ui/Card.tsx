import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rounded-3xl border border-border bg-surface shadow-calm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-float', className)} {...props} />;
}