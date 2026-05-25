import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';

export function GuardianRecoveryCard() {
  return (
    <Card className="space-y-4 border-success/15 bg-success/6 p-5 md:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-base font-semibold text-text">Resolution / recovery state</div>
          <p className="mt-1 text-sm leading-6 text-muted">The watch is closing down calmly after the situation resolves.</p>
        </div>
        <Badge tone="success">Recovered</Badge>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-text">Timeline archived</div>
        <div className="rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-text">Contacts notified</div>
        <div className="rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-text">Recovery handoff ready</div>
      </div>
      <Button asChild variant="secondary" className="w-full sm:w-auto">
        <Link to={ROUTES.future.recovery}>Open recovery flow</Link>
      </Button>
    </Card>
  );
}
