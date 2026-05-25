import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import type { FakeCallState } from '@/types/fakeCall';

type FakeCallHeaderProps = {
  state: FakeCallState;
};

const stateMeta: Record<FakeCallState, { title: string; description: string; tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' }> = {
  incoming: { title: 'Fake call incoming', description: 'A believable call surface for a discreet exit.', tone: 'primary' },
  ongoing: { title: 'Fake ongoing call', description: 'The call stays quiet and realistic, without theatrics.', tone: 'neutral' },
  'silent-escape': { title: 'Silent escape mode', description: 'The user can leave the situation calmly and discreetly.', tone: 'success' },
  destination: { title: 'Safe destination shortcut', description: 'Choose a practical destination without clutter.', tone: 'primary' },
  dismissal: { title: 'Safe dismissal', description: 'The fake call closes in a controlled way.', tone: 'success' },
  'return-home': { title: 'Return to home', description: 'The app transitions back to the main dashboard.', tone: 'success' },
};

export function FakeCallHeader({ state }: FakeCallHeaderProps) {
  const meta = stateMeta[state];

  return (
    <Card className={cn('space-y-4 p-5 md:p-6', state === 'silent-escape' && 'border-success/15 bg-success/6')}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-text md:text-3xl">{meta.title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{meta.description}</p>
        </div>
        <Badge tone={meta.tone}>{state}</Badge>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <InfoChip label="Discreetness" value="High" />
        <InfoChip label="Believability" value="Realistic" />
        <InfoChip label="Escape mode" value={state === 'silent-escape' ? 'Active' : 'Ready'} />
      </div>
    </Card>
  );
}

function InfoChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface px-4 py-3">
      <div className="text-xs uppercase tracking-[0.2em] text-muted">{label}</div>
      <div className="mt-1 text-sm font-semibold text-text">{value}</div>
    </div>
  );
}
