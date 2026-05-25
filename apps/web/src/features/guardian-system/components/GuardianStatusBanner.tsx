import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import type { GuardianWatchState } from '@/types/guardian';

type GuardianStatusBannerProps = {
  state: GuardianWatchState;
};

const bannerMeta: Record<GuardianWatchState, { title: string; description: string; tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' }> = {
  overview: { title: 'Guardian live overview', description: 'A calm trusted-contact safety surface for supporting the user.', tone: 'primary' },
  safe: { title: 'User is safe', description: 'The live watch confirms the journey is stable.', tone: 'success' },
  journey: { title: 'Journey in progress', description: 'The app is showing a quiet travel support state.', tone: 'primary' },
  warning: { title: 'Safety watch raised', description: 'A subtle concern is visible without panic-heavy styling.', tone: 'warning' },
  escalation: { title: 'Guardian escalation', description: 'Trusted contacts should pay attention to the next update.', tone: 'danger' },
  resolution: { title: 'Resolution in progress', description: 'The watch is closing calmly and moving toward recovery.', tone: 'success' },
};

export function GuardianStatusBanner({ state }: GuardianStatusBannerProps) {
  const meta = bannerMeta[state];

  return (
    <Card className={cn('space-y-4 p-5 md:p-6', state === 'escalation' && 'border-danger/20 bg-danger/6')}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-text md:text-3xl">{meta.title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{meta.description}</p>
        </div>
        <Badge tone={meta.tone}>{state}</Badge>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <InfoChip label="Session" value="Live watch" />
        <InfoChip label="Trusted contact" value="Connected" />
        <InfoChip label="Support state" value={state === 'safe' ? 'Confirmed' : state === 'resolution' ? 'Closing' : 'Active'} />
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
