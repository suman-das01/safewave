import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Surface } from '@/components/ui/Surface';

export function GuardianLiveOverview() {
  return (
    <div className="grid gap-4 xl:grid-cols-[1.06fr_0.94fr]">
      <Card className="space-y-5 p-5 md:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-text">User safety status</div>
            <p className="mt-1 text-sm leading-6 text-muted">A single, calm view of the current user safety state.</p>
          </div>
          <Badge tone="success">Stable</Badge>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Surface className="space-y-2 px-4 py-3">
            <div className="text-xs uppercase tracking-[0.2em] text-muted">Confirmed status</div>
            <div className="text-sm font-semibold text-text">Safe check-in received</div>
            <div className="text-sm text-muted">The user responded within the expected window.</div>
          </Surface>
          <Surface className="space-y-2 px-4 py-3">
            <div className="text-xs uppercase tracking-[0.2em] text-muted">Journey state</div>
            <div className="text-sm font-semibold text-text">Protected route active</div>
            <div className="text-sm text-muted">Guardian updates are staying quiet and readable.</div>
          </Surface>
        </div>
      </Card>

      <Card className="space-y-5 p-5 md:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-text">Live location preview</div>
            <p className="mt-1 text-sm leading-6 text-muted">A placeholder for future map rendering. No real map integration is used here.</p>
          </div>
          <Badge tone="neutral">Placeholder</Badge>
        </div>
        <div className="rounded-3xl border border-border bg-[radial-gradient(circle_at_center,rgba(15,118,110,0.08),transparent_55%)] p-4">
          <div className="flex min-h-[16rem] items-center justify-center rounded-[1.75rem] border border-dashed border-border bg-surfaceMuted text-center">
            <div className="space-y-2 px-6">
              <div className="text-sm font-semibold text-text">Location preview stays intentionally minimal</div>
              <p className="text-sm leading-6 text-muted">Future map data will appear here without changing the visual language of the guardian surface.</p>
            </div>
          </div>
        </div>
        <Button variant="secondary" className="w-full sm:w-auto">Open contact summary</Button>
      </Card>
    </div>
  );
}
