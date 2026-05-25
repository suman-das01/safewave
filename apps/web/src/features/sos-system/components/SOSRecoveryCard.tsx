import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';

type SOSRecoveryCardProps = {
  activeState: 'resolved' | 'recovery-transition';
  onRecovery: () => void;
};

export function SOSRecoveryCard({ activeState, onRecovery }: SOSRecoveryCardProps) {
  const isTransition = activeState === 'recovery-transition';

  return (
    <Card className="space-y-4 border-success/15 bg-success/6 p-5 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-text md:text-3xl">{isTransition ? 'Transition to recovery' : 'All-clear safe resolution'}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            {isTransition
              ? 'The emergency is easing and the user is being guided into a calmer mode.'
              : 'The flow has closed cleanly. The app now shifts out of emergency posture.'}
          </p>
        </div>
        <Badge tone="success">Safe</Badge>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Card className="space-y-2 p-4">
          <div className="text-sm font-semibold text-text">Recovery handoff</div>
          <p className="text-sm leading-6 text-muted">A future recovery system can take over here with breathing, support, and closure tools.</p>
        </Card>
        <Card className="space-y-2 p-4">
          <div className="text-sm font-semibold text-text">Session closed</div>
          <p className="text-sm leading-6 text-muted">Emergency state, timeline, and safety context are ready to be archived later.</p>
        </Card>
      </div>
      <Button asChild onClick={onRecovery} className="w-full sm:w-auto">
        <Link to={ROUTES.future.recovery}>Move to recovery view</Link>
      </Button>
    </Card>
  );
}
