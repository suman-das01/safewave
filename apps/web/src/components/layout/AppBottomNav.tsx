import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { NAVIGATION_SECTIONS } from '@/constants/navigation';
import { cn } from '@/lib/cn';

const primaryItems = NAVIGATION_SECTIONS.flatMap((section) => section.items).slice(0, 4);

export function AppBottomNav() {
  const location = useLocation();

  return (
    <nav
      aria-label="Bottom navigation"
      className="safe-px fixed inset-x-0 bottom-0 z-30 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden"
    >
      <div className="mx-auto grid max-w-[var(--content-max-width)] grid-cols-4 gap-2 rounded-[1.75rem] border border-border/60 bg-surface/78 p-2 shadow-float backdrop-blur-xl">
        {primaryItems.map((item) => {
          const active = location.pathname === item.href;
          return (
            <Link
              key={item.label}
              to={item.disabled ? ROUTES.future.home : item.href}
              aria-disabled={item.disabled}
              className={cn(
                'flex min-h-14 flex-col items-center justify-center gap-1 rounded-[1.3rem] px-2 py-2 text-[11px] font-semibold transition-all duration-200 ease-out',
                active ? 'bg-primary/10 text-primary shadow-sm ring-1 ring-primary/15' : 'text-muted hover:bg-bg/60 hover:text-text',
                item.disabled && 'pointer-events-none opacity-55',
              )}
            >
              <span className="truncate">{item.label}</span>
              <span className="sr-only">{item.description}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
