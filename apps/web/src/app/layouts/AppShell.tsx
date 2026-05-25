import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type AppShellProps = {
  children: ReactNode;
  className?: string;
};

export function AppShell({ children, className }: AppShellProps) {
  return (
    <div className={cn('safe-screen relative isolate flex flex-col overflow-hidden bg-bg text-text', className)}>
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-gradient-to-b from-primary/12 via-primary/4 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-80 bg-gradient-to-t from-accent/8 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(15,118,110,0.12),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.028] [background-image:linear-gradient(rgba(15,23,42,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.45)_1px,transparent_1px)] [background-size:42px_42px]" />
      {children}
    </div>
  );
}