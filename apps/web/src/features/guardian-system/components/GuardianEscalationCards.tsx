import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Surface } from '@/components/ui/Surface';

export function GuardianEscalationCards() {
  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
      <Card className="space-y-4 p-5 md:p-6">
        <div>
          <div className="text-base font-semibold text-text">Guardian communication cards</div>
          <p className="mt-1 text-sm leading-6 text-muted">Structured guidance for what each trusted contact sees and does.</p>
        </div>
        <div className="grid gap-3">
          <Surface className="flex items-center justify-between px-4 py-3">
            <div>
              <div className="text-sm font-semibold text-text">Primary guardian</div>
              <div className="text-sm text-muted">Receives the clearest summary first</div>
            </div>
            <Badge tone="primary">Ready</Badge>
          </Surface>
          <Surface className="flex items-center justify-between px-4 py-3">
            <div>
              <div className="text-sm font-semibold text-text">Backup guardian</div>
              <div className="text-sm text-muted">Keeps a quiet fallback path available</div>
            </div>
            <Badge tone="neutral">Muted</Badge>
          </Surface>
        </div>
      </Card>

      <Card className="space-y-4 border-success/15 bg-success/6 p-5 md:p-6">
        <div>
          <div className="text-base font-semibold text-text">Safe confirmation state</div>
          <p className="mt-1 text-sm leading-6 text-muted">A calm acknowledgement that the user is safe and the session can close later.</p>
        </div>
        <Surface className="space-y-2 px-4 py-3">
          <div className="text-sm font-semibold text-text">User confirmed safe</div>
          <div className="text-sm leading-6 text-muted">Trusted contacts can see a clear safe state without panic-heavy language.</div>
        </Surface>
        <Button className="w-full sm:w-auto">Mark as reviewed</Button>
      </Card>
    </div>
  );
}
