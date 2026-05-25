import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SOS_TIMELINE_ITEMS } from '../data';
import { SOSTimeline } from './SOSTimeline';
import { SosPulseCard } from './SosPulseCard';
import { SOSStateCard } from './SOSStateCard';
import type { SosFlowState } from '@/types/sos';

type SOSStateGridProps = {
  activeState: SosFlowState;
};

export function SOSStateGrid({ activeState }: SOSStateGridProps) {
  const isActive = activeState === 'active' || activeState === 'pulse';
  const isResolved = activeState === 'resolved' || activeState === 'recovery-transition';

  return (
    <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-4">
        <SOSStateCard
          title="Emergency timeline"
          description="A clear sequence of the current emergency flow, kept readable for the user and future support states."
          badge="Timeline"
        >
          <SOSTimeline items={SOS_TIMELINE_ITEMS} />
        </SOSStateCard>

        <SOSStateCard
          title="Guardian notification state"
          description="This is where trusted contacts are being prepared for delivery, without actually sending any backend events."
          badge="Guardians"
        >
          <div className="grid gap-2 sm:grid-cols-3">
            {['Maya ready', 'Omar prepared', 'Sana queued'].map((label, index) => (
              <Card key={label} className="space-y-2 p-4">
                <div className="text-sm font-semibold text-text">{label}</div>
                <Badge tone={index === 0 ? 'success' : index === 1 ? 'primary' : 'neutral'}>{index === 0 ? 'Delivered' : 'Queued'}</Badge>
              </Card>
            ))}
          </div>
        </SOSStateCard>
      </div>

      <div className="space-y-4">
        <SOSStateCard
          title="AI guidance placeholder"
          description="The app keeps a calm, human guidance slot ready for the future AI layer without pretending to call an API now."
          badge="Guidance"
        >
          <Card className="space-y-2 p-4">
            <div className="text-sm font-semibold text-text">Suggested next step</div>
            <p className="text-sm leading-6 text-muted">Breathe slowly. Stay where you are. SafeWave will keep the emergency flow visible and easy to follow.</p>
          </Card>
        </SOSStateCard>

        <SOSStateCard
          title="Evidence recording state"
          description="A restrained recording surface that makes capture feel serious, private, and legible."
          badge="Evidence"
        >
          <div className="space-y-3">
            <Card className="space-y-2 p-4">
              <div className="text-sm font-semibold text-text">Recording status</div>
              <p className="text-sm leading-6 text-muted">Encrypted evidence capture will begin when the backend is connected. The frontend only shows the state now.</p>
            </Card>
            <div className="grid gap-2 sm:grid-cols-2">
              <Badge tone="danger">Audio ready</Badge>
              <Badge tone="neutral">Timestamp queued</Badge>
            </div>
          </div>
        </SOSStateCard>

        <SosPulseCard active={isActive && !isResolved} tone={isResolved ? 'success' : 'danger'} />
      </div>
    </div>
  );
}
