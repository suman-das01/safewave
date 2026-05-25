import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION_SECTIONS } from '@/constants/navigation';
import { cn } from '@/lib/cn';

export function AppNavigation() {
  const location = useLocation();

  return (
    <nav
      aria-label="Primary"
      className="hidden items-center gap-1 rounded-full border border-border/60 bg-bg/55 p-1 shadow-soft backdrop-blur-xl lg:flex"
    >
      {NAVIGATION_SECTIONS.map((section) => (
        <div key={section.label} className="flex items-center gap-1 rounded-full px-1.5 py-1">
          <div className="flex flex-col items-start gap-1.5 px-2">
            <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-muted">
              {section.label}
            </span>
            <div className="flex items-center gap-1.5">
              {section.items.map((item) => {
                const active = location.pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    aria-current={active ? 'page' : undefined}
                    aria-disabled={item.disabled}
                    className={cn(
                      'rounded-full px-3 py-2 text-sm font-semibold transition-all duration-200 ease-out',
                      active
                        ? 'bg-primary/10 text-primary shadow-sm ring-1 ring-primary/15'
                        : 'text-muted hover:bg-surface/80 hover:text-text',
                      item.disabled && 'pointer-events-none opacity-50',
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      ))}
    </nav>
  );
}