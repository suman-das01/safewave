import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { ScreenTemplate } from '@/components/layout/ScreenTemplate';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { Surface } from '@/components/ui/Surface';
import { Textarea } from '@/components/ui/Textarea';
import { pageEnter, staggerContainer, staggerItem } from '@/components/animations/motion';
import { ROUTES } from '@/constants/routes';
import type { JourneyFlowState } from '@/types/journey';
import { JOURNEY_FLOW_STEPS, JOURNEY_TIMELINE, TRUSTED_JOURNEY_CONTACTS } from '../data';

const journeyStates: JourneyFlowState[] = [
  'setup',
  'destination',
  'guardian',
  'start',
  'progress',
  'eta',
  'warning',
  'tracking',
  'check-in',
  'unsafe-route',
  'arrival',
  'completed',
  'monitoring',
  'timeline',
  'return-home',
];

export function JourneyModeFlowShell() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [destination, setDestination] = useState('Home');
  const [eta, setEta] = useState('18 min');
  const [selectedGuardian, setSelectedGuardian] = useState('Maya');
  const navigate = useNavigate();

  const activeState = journeyStates[activeIndex];
  const canAdvance = activeIndex < journeyStates.length - 1;
  const stepMeta = useMemo(() => JOURNEY_FLOW_STEPS.find((step) => step.id === activeState) ?? JOURNEY_FLOW_STEPS[0], [activeState]);

  const advance = () => {
    if (!canAdvance) {
      return;
    }
    setActiveIndex((current) => Math.min(current + 1, journeyStates.length - 1));
  };

  const back = () => setActiveIndex((current) => Math.max(current - 1, 0));
  const reset = () => setActiveIndex(0);
  const goHome = () => navigate(ROUTES.future.home);
  const startJourney = () => setActiveIndex(3);
  const confirmArrival = () => setActiveIndex(10);
  const completeJourney = () => setActiveIndex(11);
  const safeCheckIn = () => setActiveIndex(8);
  const unsafeRoute = () => setActiveIndex(9);

  return (
    <motion.section className="flex flex-1 flex-col gap-6" variants={staggerContainer} initial="hidden" animate="show">
      <ScreenTemplate
        eyebrow="Protected travel"
        title="Journey Mode"
        description="A calm, intelligent travel experience that supports safe arrival without feeling like a logistics app or location-sharing tool."
        actions={<Badge tone="primary">{stepMeta.title}</Badge>}
      >
        <motion.div className="grid gap-3 md:grid-cols-3 xl:grid-cols-5" variants={staggerItem}>
          {JOURNEY_FLOW_STEPS.map((step, index) => (
            <StepRail key={step.id} title={step.title} detail={step.detail} active={index === activeIndex} complete={index < activeIndex} />
          ))}
        </motion.div>
      </ScreenTemplate>

      <SectionContainer title="Journey setup screen" description="Set the trip up with only the details needed to keep it calm and protected.">
        <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
          <Card className="space-y-4 p-5 md:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-base font-semibold text-text">Destination confirmation surface</div>
                <p className="mt-1 text-sm leading-6 text-muted">The destination is stated plainly without map clutter or transit-style framing.</p>
              </div>
              <Badge tone="success">Confirmed</Badge>
            </div>
            <div className="space-y-3">
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted">Destination</div>
                <Input value={destination} onChange={(event) => setDestination(event.target.value)} />
              </div>
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted">Safe ETA</div>
                <Input value={eta} onChange={(event) => setEta(event.target.value)} />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <MetricCard label="Mode" value="Journey protection" />
              <MetricCard label="Tracking" value="Quiet" />
              <MetricCard label="Tone" value="Non-invasive" />
            </div>
          </Card>

          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Trusted guardian selection</div>
            <p className="text-sm leading-6 text-muted">Only trusted contacts chosen by the user are shown here.</p>
            <div className="grid gap-3">
              {TRUSTED_JOURNEY_CONTACTS.map((contact) => (
                <Surface key={contact.name} className="flex items-center justify-between gap-3 px-4 py-3">
                  <div>
                    <div className="text-sm font-semibold text-text">{contact.name}</div>
                    <div className="text-sm text-muted">{contact.relation}</div>
                  </div>
                  <Badge tone={contact.tone}>{selectedGuardian === contact.name ? 'Selected' : 'Available'}</Badge>
                </Surface>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => setSelectedGuardian('Maya')}>Set Maya</Button>
              <Button variant="secondary" onClick={() => setSelectedGuardian('Omar')}>Set Omar</Button>
            </div>
          </Card>
        </div>
      </SectionContainer>

      <SectionContainer title="Journey start state" description="A subdued handoff into the active journey without heavy motion or map dominance.">
        <div className="grid gap-4 xl:grid-cols-[1fr_0.95fr]">
          <Card className="space-y-4 p-5 md:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-base font-semibold text-text">Live journey progress UI</div>
                <p className="mt-1 text-sm leading-6 text-muted">Progress is shown as a calm state, not a car-tracking or delivery experience.</p>
              </div>
              <Badge tone="primary">Active</Badge>
            </div>
            <div className="space-y-3">
              <div className="rounded-3xl border border-border bg-surfaceMuted p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-text">Journey progress</div>
                    <div className="text-sm text-muted">Status is steady and readable</div>
                  </div>
                  <Badge tone="success">On route</Badge>
                </div>
                <div className="mt-4 h-2 rounded-full bg-border">
                  <div className="h-2 w-2/3 rounded-full bg-primary" />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Surface className="px-4 py-3">
                  <div className="text-xs uppercase tracking-[0.2em] text-muted">Quiet monitoring</div>
                  <div className="mt-1 text-sm font-semibold text-text">Active</div>
                </Surface>
                <Surface className="px-4 py-3">
                  <div className="text-xs uppercase tracking-[0.2em] text-muted">Manual check-in</div>
                  <div className="mt-1 text-sm font-semibold text-text">Ready</div>
                </Surface>
              </div>
            </div>
          </Card>

          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Safe ETA overview</div>
            <p className="text-sm leading-6 text-muted">A small timing summary keeps arrival expectations practical and calm.</p>
            <div className="space-y-3">
              <StatusRow label="Estimated arrival" value={eta} tone="primary" />
              <StatusRow label="Update style" value="Quiet" tone="neutral" />
              <StatusRow label="Delay buffer" value="Minimal" tone="success" />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={startJourney}>Start journey</Button>
              <Button variant="secondary" onClick={advance}>Advance view</Button>
            </div>
          </Card>
        </div>
      </SectionContainer>

      <SectionContainer title="Journey support states" description="Supporting states stay readable without overwhelming the user.">
        <div className="grid gap-4 xl:grid-cols-[1fr_0.95fr]">
          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Delayed arrival warning state</div>
            <p className="text-sm leading-6 text-muted">A gentle warning appears if the trip runs longer than expected.</p>
            <Surface className="space-y-2 px-4 py-4">
              <Badge tone="warning">Delayed</Badge>
              <p className="text-sm leading-6 text-muted">The system would quietly remind the user to check in and continue toward safety.</p>
            </Surface>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => setActiveIndex(6)}>Show warning</Button>
              <Button variant="ghost" onClick={() => setActiveIndex(4)}>Return to progress</Button>
            </div>
          </Card>

          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Guardian tracking preview</div>
            <p className="text-sm leading-6 text-muted">Trusted contacts get a restrained preview instead of a noisy live map.</p>
            <div className="grid gap-3">
              {TRUSTED_JOURNEY_CONTACTS.map((contact) => (
                <Surface key={contact.name} className="flex items-center justify-between px-4 py-3">
                  <div>
                    <div className="text-sm font-semibold text-text">{contact.name}</div>
                    <div className="text-sm text-muted">{contact.relation}</div>
                  </div>
                  <Badge tone={contact.tone}>Preview</Badge>
                </Surface>
              ))}
            </div>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Manual safe check-in action</div>
            <p className="text-sm leading-6 text-muted">The user can confirm safety at any time without needing a heavy interaction pattern.</p>
            <Textarea value="I arrived safely. Thanks for staying on watch." readOnly />
            <div className="flex flex-wrap gap-3">
              <Button onClick={safeCheckIn}>Mark safe</Button>
              <Button variant="secondary" onClick={confirmArrival}>Arrival next</Button>
            </div>
          </Card>

          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Unsafe route warning placeholder</div>
            <p className="text-sm leading-6 text-muted">A future route concern state can appear here without introducing map-first design.</p>
            <Surface className="space-y-2 px-4 py-4">
              <Badge tone="danger">Placeholder</Badge>
              <p className="text-sm leading-6 text-muted">If a route looks unsafe, the app would prioritize a quieter and safer travel choice.</p>
            </Surface>
            <Button variant="secondary" onClick={unsafeRoute}>Show placeholder warning</Button>
          </Card>
        </div>
      </SectionContainer>

      <SectionContainer title="Arrival and recovery" description="Arrival closes the travel state and then eases into recovery-friendly closure.">
        <div className="grid gap-4 xl:grid-cols-[1fr_0.95fr]">
          <Card className="space-y-4 p-5 md:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-base font-semibold text-text">Arrival confirmation state</div>
                <p className="mt-1 text-sm leading-6 text-muted">The journey resolves once the destination is reached and the user is safe.</p>
              </div>
              <Badge tone="success">Arrived</Badge>
            </div>
            <div className="rounded-3xl border border-border bg-surfaceMuted px-5 py-6">
              <div className="text-sm font-semibold text-text">Safe arrival confirmed</div>
              <p className="mt-2 text-sm leading-6 text-muted">The flow avoids loud celebration and simply settles into a secure ending.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={confirmArrival}>Confirm arrival</Button>
              <Button variant="secondary" onClick={completeJourney}>Finish journey</Button>
            </div>
          </Card>

          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Journey completed recovery state</div>
            <p className="text-sm leading-6 text-muted">The handoff below mirrors the calmer recovery experience without becoming a separate admin flow.</p>
            <Surface className="space-y-3 px-4 py-4">
              <Badge tone="success">Completed</Badge>
              <p className="text-sm leading-6 text-muted">The app can now transition into post-journey recovery support if needed.</p>
            </Surface>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link to={ROUTES.future.recovery}>Open recovery</Link>
              </Button>
              <Button variant="secondary" onClick={reset}>Reset journey</Button>
            </div>
          </Card>
        </div>
      </SectionContainer>

      <SectionContainer title="Journey timeline summary" description="A concise summary keeps the travel state understandable under pressure.">
        <div className="grid gap-3">
          {JOURNEY_TIMELINE.map((item) => (
            <Surface key={item.label} className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-sm font-semibold text-text">{item.label}</div>
                <p className="mt-1 text-sm leading-6 text-muted">{item.detail}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">{item.time}</div>
                <Badge tone={item.state === 'complete' ? 'success' : item.state === 'current' ? 'primary' : 'neutral'}>{item.state}</Badge>
              </div>
            </Surface>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer title="Return-to-home transition" description="The journey closes cleanly and returns to the main SafeWave dashboard.">
        <Card className="space-y-4 p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-base font-semibold text-text">Travel complete</div>
              <p className="mt-1 text-sm leading-6 text-muted">A quiet closing state that returns the user to the home safety surface.</p>
            </div>
            <Badge tone="primary">Ready</Badge>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={goHome}>Return home</Button>
            <Button variant="secondary" onClick={back} disabled={activeIndex === 0}>Back</Button>
          </div>
        </Card>
      </SectionContainer>

      <SectionContainer title="Flow controls" description="Advance the journey surface through its calm, structured stages.">
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={back} disabled={activeIndex === 0}>Back</Button>
          <Button onClick={advance} disabled={!canAdvance}>{canAdvance ? 'Advance stage' : 'Final stage reached'}</Button>
          <Button variant="secondary" onClick={reset}>Reset</Button>
        </div>
      </SectionContainer>
    </motion.section>
  );
}

function StepRail({ title, detail, active, complete }: { title: string; detail: string; active: boolean; complete: boolean }) {
  return (
    <Surface className={`space-y-2 px-4 py-3 ${active ? 'border-primary/20 bg-primary/6' : ''}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm font-semibold text-text">{title}</div>
        <Badge tone={complete ? 'success' : active ? 'primary' : 'neutral'}>{active ? 'Current' : complete ? 'Done' : 'Next'}</Badge>
      </div>
      <p className="text-sm leading-6 text-muted">{detail}</p>
    </Surface>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <Surface className="px-4 py-3">
      <div className="text-xs uppercase tracking-[0.2em] text-muted">{label}</div>
      <div className="mt-1 text-sm font-semibold text-text">{value}</div>
    </Surface>
  );
}

function StatusRow({ label, value, tone }: { label: string; value: string; tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' }) {
  return (
    <Surface className="flex items-center justify-between gap-3 px-4 py-3">
      <div>
        <div className="text-sm font-semibold text-text">{label}</div>
        <div className="text-sm text-muted">Status line</div>
      </div>
      <Badge tone={tone}>{value}</Badge>
    </Surface>
  );
}
