import type { TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'min-h-28 w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-text shadow-soft transition-colors placeholder:text-muted focus:border-primary/40 focus:bg-elevated focus:outline-none',
        className,
      )}
      {...props}
    />
  );
}
