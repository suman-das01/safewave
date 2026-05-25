import { AppBrand } from '@/components/shared/AppBrand';
import { AppNavigation } from '@/components/shared/AppNavigation';
import { SafeWaveStatus } from '@/components/shared/SafeWaveStatus';
import { Badge } from '@/components/ui/Badge';

type AppTopBarProps = {
  mode?: 'default' | 'onboarding' | 'emergency';
  progressLabel?: string;
};

export function AppTopBar({ mode = 'default', progressLabel }: AppTopBarProps) {
  return (
    <header className="safe-px sticky top-0 z-30 pt-3">
      <div className="mx-auto flex min-h-[var(--top-bar-height)] w-full max-w-[var(--content-max-width)] items-center justify-between gap-4 rounded-[2rem] border border-border/60 bg-surface/72 px-4 py-3 shadow-calm backdrop-blur-xl md:gap-6 md:px-5 md:py-4">
        <AppBrand />

        <div className="flex items-center gap-3 md:gap-4">
          {mode === 'default' ? <AppNavigation /> : null}
          {mode === 'emergency' ? (
            <Badge tone="danger" className="hidden md:inline-flex">
              Emergency active
            </Badge>
          ) : null}
          {mode === 'onboarding' && progressLabel ? (
            <Badge tone="primary" className="hidden md:inline-flex">
              {progressLabel}
            </Badge>
          ) : null}
          <SafeWaveStatus />
        </div>
      </div>
    </header>
  );
}
