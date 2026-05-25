import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

type FakeCallEscapeCardProps = {
  onSilentEscape: () => void;
  onQuickExit: () => void;
};

export function FakeCallEscapeCard({ onSilentEscape, onQuickExit }: FakeCallEscapeCardProps) {
  return (
    <Card className="space-y-4 p-5 md:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-base font-semibold text-text">Silent escape mode</div>
          <p className="mt-1 text-sm leading-6 text-muted">Use the call as a discreet reason to leave without drawing attention.</p>
        </div>
        <Badge tone="success">Quiet</Badge>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Button variant="secondary" onClick={onSilentEscape} className="w-full">
          Enter silent mode
        </Button>
        <Button onClick={onQuickExit} className="w-full">
          Quick-exit now
        </Button>
      </div>
    </Card>
  );
}
