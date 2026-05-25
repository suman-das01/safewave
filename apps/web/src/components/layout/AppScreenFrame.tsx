import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type AppScreenFrameProps = {
  children: ReactNode;
  className?: string;
};

export function AppScreenFrame({ children, className }: AppScreenFrameProps) {
  return <div className={cn('safe-px safe-pb flex flex-1 flex-col gap-6 py-6 md:py-8', className)}>{children}</div>;
}
