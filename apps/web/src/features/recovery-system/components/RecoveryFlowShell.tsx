import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { APP_NAME } from '@/constants/app';
import { ROUTES } from '@/constants/routes';
import { Badge } from '@/components/ui/Badge';
import { ScreenTemplate } from '@/components/layout/ScreenTemplate';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { pageEnter, staggerContainer, staggerItem } from '@/components/animations/motion';
import { RecoveryStateBanner } from './RecoveryStateBanner';
import { RecoveryTimelineSummary } from './RecoveryTimelineSummary';
import { RecoveryGuardianCards } from './RecoveryGuardianCards';
import { RecoveryBreathingCard } from './RecoveryBreathingCard';
import { RecoveryNotesArea } from './RecoveryNotesArea';
import { RecoverySupportCards } from './RecoverySupportCards';
import { RecoveryRecommendationCards } from './RecoveryRecommendationCards';
import { RecoveryReturnCard } from './RecoveryReturnCard';
import { RECOVERY_STATES, RECOVERY_TIMELINE } from '../data';
import type { RecoveryState } from '@/types/recovery';

const recoveryStates: RecoveryState[] = [
  'landing',
  'safe-now',
  'summary',
  'reassurance',
  'stabilization',
  'breathing',
  'evidence',
  'notes',
  'recommendations',
  'return-home',
  'support',
  'timeline',
];

export function RecoveryFlowShell() {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  const activeState = recoveryStates[activeIndex];
  const canAdvance = activeIndex < recoveryStates.length - 1;
  const stateLabel = RECOVERY_STATES.find((state) => state.id === activeState)?.title ?? 'Recovery';

  const advance = () => {
    if (!canAdvance) return;
    setActiveIndex((current) => Math.min(current + 1, recoveryStates.length - 1));
  };

  const back = () => setActiveIndex((current) => Math.max(current - 1, 0));
  const reset = () => setActiveIndex(0);
  const goHome = () => navigate(ROUTES.future.home);

  return (
    <motion.section className="flex flex-1 flex-col gap-6" variants={staggerContainer} initial="hidden" animate="show">
      <ScreenTemplate
        eyebrow="Post-incident care"
        title="Recovery"
        description={`A calm cooldown space that helps SafeWave move from ${APP_NAME}'s emergency flow back into everyday use.`}
        actions={<Badge tone="primary">{stateLabel}</Badge>}
      >
        <motion.div variants={staggerItem} className="space-y-4">
          <RecoveryStateBanner state={activeState} />
        </motion.div>
      </ScreenTemplate>

      <div className="grid gap-4 xl:grid-cols-[1.02fr_0.98fr]">
        <AnimatePresence mode="wait">
          {activeState === 'landing' ? (
            <motion.div key="landing" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="space-y-4 xl:col-span-2">
              <RecoveryTimelineSummary items={RECOVERY_TIMELINE} />
            </motion.div>
          ) : activeState === 'safe-now' ? (
            <motion.div key="safe" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="space-y-4 xl:col-span-2">
              <RecoveryTimelineSummary items={RECOVERY_TIMELINE} />
            </motion.div>
          ) : activeState === 'summary' ? (
            <motion.div key="summary" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="space-y-4 xl:col-span-2">
              <RecoveryTimelineSummary items={RECOVERY_TIMELINE} />
            </motion.div>
          ) : activeState === 'reassurance' ? (
            <motion.div key="reassurance" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="xl:col-span-2">
              <RecoveryGuardianCards />
            </motion.div>
          ) : activeState === 'stabilization' ? (
            <motion.div key="stabilization" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="xl:col-span-2">
              <RecoverySupportCards />
            </motion.div>
          ) : activeState === 'breathing' ? (
            <motion.div key="breathing" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="xl:col-span-2">
              <RecoveryBreathingCard />
            </motion.div>
          ) : activeState === 'evidence' ? (
            <motion.div key="evidence" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="xl:col-span-2">
              <RecoverySupportCards />
            </motion.div>
          ) : activeState === 'notes' ? (
            <motion.div key="notes" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="xl:col-span-2">
              <RecoveryNotesArea />
            </motion.div>
          ) : activeState === 'recommendations' ? (
            <motion.div key="recommendations" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="xl:col-span-2">
              <RecoveryRecommendationCards />
            </motion.div>
          ) : activeState === 'return-home' ? (
            <motion.div key="return-home" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="xl:col-span-2">
              <RecoveryReturnCard onReturnHome={goHome} />
            </motion.div>
          ) : activeState === 'support' ? (
            <motion.div key="support" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="xl:col-span-2">
              <RecoverySupportCards />
            </motion.div>
          ) : (
            <motion.div key="timeline" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="xl:col-span-2">
              <RecoveryTimelineSummary items={RECOVERY_TIMELINE} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <SectionContainer title="Recovery controls" description="A simple simulation of the recovery cooldown state machine.">
        <div className="flex flex-wrap gap-3">
          <Badge tone="neutral">Softened after SOS</Badge>
          <button className="rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-elevated" onClick={back} disabled={activeIndex === 0}>
            Back
          </button>
          <button className="rounded-full border border-border bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90" onClick={advance} disabled={!canAdvance}>
            {canAdvance ? 'Advance recovery state' : 'Final state reached'}
          </button>
          <button className="rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-elevated" onClick={reset}>
            Reset recovery
          </button>
        </div>
      </SectionContainer>

      <SectionContainer title="Return and support" description="The app stays human and grounded while easing back to normal use.">
        {activeState === 'timeline' ? <RecoveryTimelineSummary items={RECOVERY_TIMELINE} /> : <RecoverySupportCards />}
      </SectionContainer>
    </motion.section>
  );
}
