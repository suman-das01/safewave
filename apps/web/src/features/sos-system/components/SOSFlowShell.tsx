import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ScreenTemplate } from '@/components/layout/ScreenTemplate';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { Badge } from '@/components/ui/Badge';
import { useToast } from '@/components/ui/ToastProvider';
import { pageEnter, staggerContainer, staggerItem } from '@/components/animations/motion';
import type { SosFlowState } from '@/types/sos';
import { SOSActionBar } from './SOSActionBar';
import { SOSCountdownCard } from './SOSCountdownCard';
import { SOSEmergencyOverlay } from './SOSEmergencyOverlay';
import { SOSPhaseRail } from './SOSPhaseRail';
import { SOSRecoveryCard } from './SOSRecoveryCard';
import { SOSStateGrid } from './SOSStateGrid';

const flowStates: SosFlowState[] = [
  'countdown',
  'activation-transition',
  'active',
  'guardian-notifying',
  'timeline',
  'ai-guidance',
  'evidence-recording',
  'pulse',
  'resolved',
  'recovery-transition',
];

export function SOSFlowShell() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [armed, setArmed] = useState(false);
  const toast = useToast();

  const activeState = flowStates[activeIndex];
  const canAdvance = useMemo(() => {
    if (activeState === 'countdown') {
      return armed;
    }
    return activeIndex < flowStates.length - 1;
  }, [activeIndex, activeState, armed]);

  const holdStart = () => {
    if (armed) {
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      setProgress(Math.min(elapsed / duration, 1));
      if (elapsed >= duration) {
        setArmed(true);
        toast.pushToast({
          title: 'SOS preview armed',
          description: 'The emergency activation path is ready to continue.',
          tone: 'danger',
        });
        setTimeout(() => setActiveIndex(1), 300);
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  };

  const holdEnd = () => {
    if (!armed) {
      setProgress(0);
    }
  };

  const holdCancel = () => {
    if (!armed) {
      setProgress(0);
    }
  };

  const advance = () => {
    if (!canAdvance) {
      return;
    }

    if (activeState === 'countdown') {
      setArmed(true);
      setActiveIndex(1);
      return;
    }

    setActiveIndex((current) => Math.min(current + 1, flowStates.length - 1));
  };

  const back = () => {
    setActiveIndex((current) => Math.max(current - 1, 0));
  };

  const restart = () => {
    setActiveIndex(0);
    setArmed(false);
    setProgress(0);
    toast.pushToast({
      title: 'SOS flow reset',
      description: 'The active emergency simulation is back at the countdown state.',
      tone: 'neutral',
    });
  };

  const recovery = () => {
    toast.pushToast({
      title: 'Recovery transition',
      description: 'The frontend moves into calm recovery mode next.',
      tone: 'success',
    });
    setActiveIndex(9);
  };

  return (
    <motion.section className="flex flex-1 flex-col gap-6" variants={staggerContainer} initial="hidden" animate="show">
      <ScreenTemplate
        eyebrow="Emergency flow"
        title="Active SOS"
        description="A calm, believable emergency experience that keeps the core safety states visible without backend dependencies."
        actions={<Badge tone="danger">Simulation</Badge>}
      >
        <motion.div className="space-y-4" variants={staggerItem}>
          <SOSPhaseRail activeState={activeState} />
          <SOSEmergencyOverlay activeState={activeState} />
        </motion.div>
      </ScreenTemplate>

      <div className="grid gap-4 xl:grid-cols-[1fr_0.92fr]">
        <AnimatePresence mode="wait">
          {activeState === 'countdown' ? (
            <motion.div key="countdown" variants={pageEnter} initial="hidden" animate="show" exit="hidden">
              <SOSCountdownCard progress={progress} armed={armed} onHoldStart={holdStart} onHoldEnd={holdEnd} onHoldCancel={holdCancel} onPreview={() => setArmed((current) => !current)} />
            </motion.div>
          ) : activeState === 'resolved' || activeState === 'recovery-transition' ? (
            <motion.div key="recovery" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="xl:col-span-2">
              <SOSRecoveryCard activeState={activeState} onRecovery={recovery} />
            </motion.div>
          ) : (
            <motion.div key="state-grid" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="xl:col-span-2">
              <SOSStateGrid activeState={activeState} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <SectionContainer title="Flow controls" description="Navigation is intentionally simple so the emergency experience stays understandable under stress.">
        <SOSActionBar activeState={activeState} canAdvance={canAdvance} onBack={back} onAdvance={advance} onRestart={restart} />
      </SectionContainer>
    </motion.section>
  );
}
