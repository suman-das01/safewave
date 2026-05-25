import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';
import { AppErrorBoundary } from './AppErrorBoundary';
import { AppShellProvider } from '@/app/store/appShellStore';
import { ToastProvider } from '@/components/ui/ToastProvider';
import { ThemeProvider } from './ThemeProvider';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AppErrorBoundary>
      <ThemeProvider>
        <AppShellProvider>
          <ToastProvider>
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
          </ToastProvider>
        </AppShellProvider>
      </ThemeProvider>
    </AppErrorBoundary>
  );
}