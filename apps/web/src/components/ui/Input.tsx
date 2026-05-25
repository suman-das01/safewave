import type { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-text shadow-soft transition-colors placeholder:text-muted focus:border-primary/40 focus:bg-elevated focus:outline-none',
        className,
      )}
      {...props}
    />
  );
}
