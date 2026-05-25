import { Button } from '@/components/ui/Button';
import { Surface } from '@/components/ui/Surface';
import type { SosFlowState } from '@/types/sos';

type SOSActionBarProps = {
  activeState: SosFlowState;
  canAdvance: boolean;
  onBack: () => void;
  onAdvance: () => void;
  onRestart: () => void;
};

const labels: Record<SosFlowState, string> = {
  countdown: 'Start countdown',
  'activation-transition': 'Continue activation',
  active: 'Show guardian stage',
  'guardian-notifying': 'Show timeline',
  timeline: 'Show guidance',
  'ai-guidance': 'Show evidence',
  'evidence-recording': 'Show pulse',
  pulse: 'Resolve safely',
  resolved: 'Move to recovery',
  'recovery-transition': 'Restart flow',
};

export function SOSActionBar({ activeState, canAdvance, onBack, onAdvance, onRestart }: SOSActionBarProps) {
  return (
    <Surface className="sticky bottom-4 z-10 flex flex-col gap-3 border-border/70 bg-surface/88 p-4 shadow-float backdrop-blur-md md:flex-row md:items-center md:justify-between">
      <div className="text-sm leading-6 text-muted">
        This flow stays calm and readable under stress. It simulates the emergency experience without backend or network actions.
      </div>
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={onBack} disabled={activeState === 'countdown'}>
          Back
        </Button>
        {activeState === 'recovery-transition' ? (
          <Button onClick={onRestart}>Restart simulation</Button>
        ) : (
          <Button variant={canAdvance ? 'danger' : 'secondary'} onClick={onAdvance} disabled={!canAdvance}>
            {labels[activeState]}
          </Button>
        )}
      </div>
    </Surface>
  );
}
