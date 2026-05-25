import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import type { FakeCallState } from '@/types/fakeCall';

type FakeCallPhoneCardProps = {
  state: FakeCallState;
  callerName: string;
  callerLabel: string;
  onAnswer: () => void;
  onEscape: () => void;
};

export function FakeCallPhoneCard({ state, callerName, callerLabel, onAnswer, onEscape }: FakeCallPhoneCardProps) {
  const isIncoming = state === 'incoming';
  const isOngoing = state === 'ongoing' || state === 'silent-escape' || state === 'destination';

  return (
    <Card className={cn('space-y-5 p-5 md:p-6', isIncoming && 'border-primary/15 bg-primary/6')}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-text">Realistic caller UI</div>
          <p className="mt-1 text-sm leading-6 text-muted">A believable call surface that keeps the interaction subtle and useful.</p>
        </div>
        <Badge tone={isIncoming ? 'primary' : 'neutral'}>{isIncoming ? 'Incoming' : 'Connected'}</Badge>
      </div>

      <div className="rounded-[2rem] border border-border bg-surface p-5 shadow-calm">
        <div className="space-y-5 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-border bg-elevated text-2xl font-semibold text-text">
            {callerName.slice(0, 1)}
          </div>
          <div>
            <div className="text-xl font-semibold text-text">{callerName}</div>
            <div className="mt-1 text-sm text-muted">{callerLabel}</div>
          </div>
          <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted">{isIncoming ? 'Incoming call' : 'Call in progress'}</div>
          <div className="mx-auto h-12 w-12 rounded-full border border-border bg-surfaceMuted" />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Button variant="secondary" onClick={onEscape} className="w-full">
          Emergency quick-trigger
        </Button>
        <Button variant={isOngoing ? 'danger' : 'primary'} onClick={onAnswer} className="w-full">
          {isIncoming ? 'Answer call' : 'Continue call'}
        </Button>
      </div>
    </Card>
  );
}
