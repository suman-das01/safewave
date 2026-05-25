import { cn } from '@/lib/cn';
import type { SosTimelineItem } from '@/types/sos';

type SOSTimelineProps = {
  items: SosTimelineItem[];
};

export function SOSTimeline({ items }: SOSTimelineProps) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.label} className="flex gap-3">
          <div className="flex flex-col items-center">
            <span
              className={cn(
                'mt-1 h-3 w-3 rounded-full',
                item.state === 'complete' ? 'bg-success' : item.state === 'current' ? 'bg-danger' : 'bg-border',
              )}
            />
            <span className="mt-1 h-full w-px flex-1 bg-border/70" />
          </div>
          <div className="pb-2">
            <div className="text-sm font-semibold text-text">{item.label}</div>
            <div className="text-sm leading-6 text-muted">{item.detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
