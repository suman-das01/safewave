import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ScreenTemplate } from '@/components/layout/ScreenTemplate';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { pageEnter, staggerContainer, staggerItem } from '@/components/animations/motion';
import { FAKE_CALL_CONVERSATION_PROMPTS, FAKE_DESTINATIONS } from '../data';
import type { FakeCallState } from '@/types/fakeCall';
import { FakeCallHeader } from './FakeCallHeader';
import { FakeCallPhoneCard } from './FakeCallPhoneCard';
import { FakeCallEscapeCard } from './FakeCallEscapeCard';
import { FakeCallConversationHelper } from './FakeCallConversationHelper';
import { FakeCallDestinationCards } from './FakeCallDestinationCards';
import { FakeCallQuickShortcuts } from './FakeCallQuickShortcuts';

const fakeCallStates: FakeCallState[] = ['incoming', 'ongoing', 'silent-escape', 'destination', 'dismissal', 'return-home'];

export function FakeCallFlowShell() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedDestination, setSelectedDestination] = useState('Home');
  const navigate = useNavigate();

  const activeState = fakeCallStates[activeIndex];
  const canAdvance = activeIndex < fakeCallStates.length - 1;
  const callerName = useMemo(() => 'Maya', []);
  const callerLabel = useMemo(() => 'Friend calling', []);

  const advance = () => {
    if (!canAdvance) return;
    setActiveIndex((current) => Math.min(current + 1, fakeCallStates.length - 1));
  };

  const back = () => setActiveIndex((current) => Math.max(current - 1, 0));
  const reset = () => setActiveIndex(0);
  const goHome = () => navigate(ROUTES.future.home);

  const answer = () => {
    if (activeState === 'incoming') {
      setActiveIndex(1);
      return;
    }
    advance();
  };

  const escape = () => setActiveIndex(2);
  const silentEscape = () => setActiveIndex(2);
  const selectDestination = (label: string) => {
    setSelectedDestination(label);
    setActiveIndex(3);
  };
  const dismiss = () => setActiveIndex(4);

  return (
    <motion.section className="flex flex-1 flex-col gap-6" variants={staggerContainer} initial="hidden" animate="show">
      <ScreenTemplate
        eyebrow="Discreet safety tool"
        title="Fake Call"
        description="A believable, subtle escape surface that helps the user exit safely without looking like a prank tool."
        actions={<Badge tone="primary">Quick escape</Badge>}
      >
        <motion.div className="space-y-4" variants={staggerItem}>
          <FakeCallHeader state={activeState} />
        </motion.div>
      </ScreenTemplate>

      <div className="grid gap-4 xl:grid-cols-[1.02fr_0.98fr]">
        <AnimatePresence mode="wait">
          {activeState === 'incoming' || activeState === 'ongoing' ? (
            <motion.div key="phone" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="space-y-4">
              <FakeCallPhoneCard state={activeState} callerName={callerName} callerLabel={callerLabel} onAnswer={answer} onEscape={escape} />
              <FakeCallConversationHelper prompts={FAKE_CALL_CONVERSATION_PROMPTS} />
            </motion.div>
          ) : activeState === 'silent-escape' ? (
            <motion.div key="silent-escape" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="space-y-4 xl:col-span-2">
              <FakeCallEscapeCard onSilentEscape={silentEscape} onQuickExit={advance} />
            </motion.div>
          ) : activeState === 'destination' ? (
            <motion.div key="destination" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="space-y-4 xl:col-span-2">
              <SectionContainer title="Safe destination shortcuts" description="A small set of realistic destinations for quick, discreet movement.">
                <FakeCallDestinationCards destinations={FAKE_DESTINATIONS} onSelect={selectDestination} />
              </SectionContainer>
              <SectionContainer title="Selected destination" description="The current shortcut is kept visible for clarity under pressure.">
                <Badge tone="success">{selectedDestination}</Badge>
              </SectionContainer>
            </motion.div>
          ) : activeState === 'dismissal' ? (
            <motion.div key="dismissal" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="xl:col-span-2">
              <FakeCallEscapeCard onSilentEscape={dismiss} onQuickExit={goHome} />
            </motion.div>
          ) : (
            <motion.div key="return-home" variants={pageEnter} initial="hidden" animate="show" exit="hidden" className="xl:col-span-2">
              <SectionContainer title="Return-to-home transition" description="The fake call closes and the user is brought back to the main SafeWave dashboard.">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button onClick={goHome}>Return to home</Button>
                  <Button variant="secondary" onClick={reset}>Restart fake call</Button>
                </div>
              </SectionContainer>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <SectionContainer title="Escape guidance" description="Short, discreet guidance for staying calm and believable during the escape.">
        <div className="grid gap-4 lg:grid-cols-2">
          <CardGuide title="Quick-exit interaction" detail="Use the call as a natural reason to move, leave, or regroup." />
          <CardGuide title="Emergency quick-trigger card" detail="A fast path into SOS, guardian, and recovery if the situation changes." />
        </div>
      </SectionContainer>

      <SectionContainer title="Quick-access emergency shortcuts" description="Useful routes remain accessible without turning the experience into a flashy tool screen.">
        <FakeCallQuickShortcuts />
      </SectionContainer>

      <SectionContainer title="Flow controls" description="Simple progression through the fake-call escape states.">
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={back} disabled={activeIndex === 0}>Back</Button>
          <Button variant={activeState === 'dismissal' ? 'danger' : 'primary'} onClick={advance} disabled={!canAdvance}>Advance state</Button>
          <Button variant="secondary" onClick={reset}>Reset</Button>
        </div>
      </SectionContainer>
    </motion.section>
  );
}

function CardGuide({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="rounded-3xl border border-border bg-surface p-5">
      <div className="text-base font-semibold text-text">{title}</div>
      <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
    </div>
  );
}
