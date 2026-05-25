import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import type { RecoveryState } from '@/types/recovery';

type RecoveryStateBannerProps = {
  state: RecoveryState;
};

const bannerMeta: Record<RecoveryState, { title: string; description: string; tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' }> = {
  landing: { title: 'Recovery experience', description: 'A calm post-incident cooldown system.', tone: 'primary' },
  'safe-now': { title: 'You are safe now', description: 'The emergency has passed and the app is easing down.', tone: 'success' },
  summary: { title: 'Emergency resolution summary', description: 'A clear, minimal overview of what happened.', tone: 'primary' },
  reassurance: { title: 'Guardian reassurance', description: 'Trusted contacts are in a quiet support state.', tone: 'primary' },
  stabilization: { title: 'Emotional stabilization', description: 'Grounded, gentle, and realistic support.', tone: 'neutral' },
  breathing: { title: 'Breathing support', description: 'Simple recovery UI without meditation-app styling.', tone: 'neutral' },
  evidence: { title: 'Evidence secured', description: 'The incident material is confirmed as protected.', tone: 'success' },
  notes: { title: 'Incident notes', description: 'A quiet place to capture what matters later.', tone: 'neutral' },
  recommendations: { title: 'Recovery recommendations', description: 'Practical next steps, kept soft and usable.', tone: 'primary' },
  'return-home': { title: 'Return to home', description: 'The app is transitioning back to the dashboard.', tone: 'success' },
  support: { title: 'Post-incident support', description: 'Support cards remain available without pressure.', tone: 'primary' },
  timeline: { title: 'Recovery timeline summary', description: 'A summary of the cooldown path and closure.', tone: 'neutral' },
};

export function RecoveryStateBanner({ state }: RecoveryStateBannerProps) {
  const meta = bannerMeta[state];

  return (
    <Card className={cn('space-y-4 p-5 md:p-6', state === 'safe-now' && 'border-success/15 bg-success/6')}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-text md:text-3xl">{meta.title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{meta.description}</p>
        </div>
        <Badge tone={meta.tone}>{state}</Badge>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <InfoChip label="Incident" value="Resolved" />
        <InfoChip label="Status" value="Cooldown active" />
        <InfoChip label="Support" value="Available" />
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
