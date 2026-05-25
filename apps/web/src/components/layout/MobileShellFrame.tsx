import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type MobileShellFrameProps = {
  children: ReactNode;
  className?: string;
};

export function MobileShellFrame({ children, className }: MobileShellFrameProps) {
  return (
    <div
      className={cn(
        'mx-auto flex min-h-full w-full max-w-[var(--content-max-width)] flex-col',
        'md:rounded-[2rem] md:border md:border-border/70 md:bg-surface md:shadow-float',
        className,
      )}
    >
      {children}
    </div>
  );
}
