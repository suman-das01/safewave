import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ScreenTemplate } from '@/components/layout/ScreenTemplate';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { pageEnter, staggerContainer, staggerItem } from '@/components/animations/motion';
import type { GuardianWatchState } from '@/types/guardian';
import { GUARDIAN_CONTACT_REACTIONS, GUARDIAN_STATES, GUARDIAN_TIMELINE } from '../data';
import { GuardianStatusBanner } from './GuardianStatusBanner';
import { GuardianLiveOverview } from './GuardianLiveOverview';
import { GuardianJourneyTimeline } from './GuardianJourneyTimeline';
import { GuardianReactionCards } from './GuardianReactionCards';
import { GuardianEscalationCards } from './GuardianEscalationCards';
import { GuardianRecoveryCard } from './GuardianRecoveryCard';

const guardianStates: GuardianWatchState[] = ['overview', 'safe', 'journey', 'warning', 'escalation', 'resolution'];

export function GuardianLiveWatchShell() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeState = guardianStates[activeIndex];
  const canAdvance = activeIndex < guardianStates.length - 1;

  const title = useMemo(() => GUARDIAN_STATES.find((item) => item.id === activeState)?.title ?? 'Overview', [activeState]);

  const advance = () => {
    if (!canAdvance) {
      return;
    }
    setActiveIndex((current) => Math.min(current + 1, guardianStates.length - 1));
  };

  const back = () => {
    setActiveIndex((current) => Math.max(current - 1, 0));
  };

  const reset = () => setActiveIndex(0);

  return (
    <motion.section className="flex flex-1 flex-col gap-6" variants={staggerContainer} initial="hidden" animate="show">
      <ScreenTemplate
        eyebrow="Guardian live watch"
        title="Guardian"
        description="A calm, realtime-inspired trusted-contact experience that keeps the situation readable without feeling like a chat app or dashboard."
        actions={<Badge tone="primary">{title}</Badge>}
      >
        <motion.div className="space-y-4" variants={staggerItem}>
          <GuardianStatusBanner state={activeState} />
          <GuardianLiveOverview />
        </motion.div>
      </ScreenTemplate>

      <SectionContainer title="Live journey timeline" description="A quiet overview of the journey and watch state progression.">
        <GuardianJourneyTimeline items={GUARDIAN_TIMELINE} />
      </SectionContainer>

      <SectionContainer title="Trusted contact reaction states" description="A simple view of what each contact is doing without turning the experience into social software.">
        <GuardianReactionCards contacts={GUARDIAN_CONTACT_REACTIONS} />
      </SectionContainer>

      <SectionContainer title="Guardian communication and recovery" description="Calm support cards for escalation, confirmation, and closure.">
        <div className="space-y-4">
          {activeState === 'escalation' ? (
            <GuardianEscalationCards />
          ) : activeState === 'resolution' ? (
            <GuardianRecoveryCard />
          ) : (
            <GuardianEscalationCards />
          )}
        </div>
      </SectionContainer>

      <SectionContainer title="Watch controls" description="Simulated state transitions used to preview the trusted-contact experience.">
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={back} disabled={activeIndex === 0}>
            Back
          </Button>
          <Button variant={activeState === 'escalation' ? 'danger' : 'primary'} onClick={advance} disabled={!canAdvance}>
            {canAdvance ? 'Advance watch state' : 'Final state reached'}
          </Button>
          <Button variant="secondary" onClick={reset}>
            Reset watch
          </Button>
        </div>
      </SectionContainer>

      <AnimatePresence mode="wait">
        {activeState === 'safe' ? (
          <motion.div key="safe-confirmation" variants={pageEnter} initial="hidden" animate="show" exit="hidden">
            <SectionContainer title="Safe confirmation state" description="A calm confirmation that keeps the guardian informed without overreacting.">
              <GuardianEscalationCards />
            </SectionContainer>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.section>
  );
}
