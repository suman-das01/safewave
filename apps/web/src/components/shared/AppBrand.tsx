import { APP_NAME, APP_TAGLINE } from '@/constants/app';

export function AppBrand() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-primary/15 bg-primary/10 text-sm font-bold text-primary shadow-sm">
        S
      </div>
      <div className="leading-tight">
        <div className="text-sm font-semibold tracking-tight text-text md:text-base">{APP_NAME}</div>
        <div className="hidden max-w-[240px] truncate text-xs text-muted sm:block">{APP_TAGLINE}</div>
      </div>
    </div>
  );
}