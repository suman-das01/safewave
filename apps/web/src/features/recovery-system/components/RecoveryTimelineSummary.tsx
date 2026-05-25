import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import type { RecoveryTimelineItem } from '@/types/recovery';

type RecoveryTimelineSummaryProps = {
  items: RecoveryTimelineItem[];
};

export function RecoveryTimelineSummary({ items }: RecoveryTimelineSummaryProps) {
  return (
    <Card className="space-y-4 p-5 md:p-6">
      <div>
        <div className="text-base font-semibold text-text">Recovery timeline summary</div>
        <p className="mt-1 text-sm leading-6 text-muted">A short summary of how the incident closed and how recovery is moving forward.</p>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.label} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span className={cn('mt-1 h-3 w-3 rounded-full', item.state === 'complete' ? 'bg-success' : item.state === 'current' ? 'bg-primary' : 'bg-border')} />
              <span className="mt-1 h-full w-px flex-1 bg-border/70" />
            </div>
            <div className="pb-2">
              <div className="text-sm font-semibold text-text">{item.label}</div>
              <div className="text-sm leading-6 text-muted">{item.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
