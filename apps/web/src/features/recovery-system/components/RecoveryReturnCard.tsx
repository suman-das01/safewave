import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

type RecoveryReturnCardProps = {
  onReturnHome: () => void;
};

export function RecoveryReturnCard({ onReturnHome }: RecoveryReturnCardProps) {
  return (
    <Card className="space-y-4 border-success/15 bg-success/6 p-5 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-base font-semibold text-text">Return-to-home transition</div>
          <p className="mt-1 text-sm leading-6 text-muted">The recovery cooldown is closing and the app is ready to move back to the home view.</p>
        </div>
        <Badge tone="success">Ready</Badge>
      </div>
      <Button onClick={onReturnHome} className="w-full sm:w-auto">
        Return to home
      </Button>
    </Card>
  );
}
