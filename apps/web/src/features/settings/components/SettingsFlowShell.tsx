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
import type { SettingsFlowState } from '@/types/settings';
import { CONTACT_PREFS, PERSONAL_SAFETY_POINTS, SECURITY_REASSURANCE_POINTS, SETTINGS_FLOW_STEPS, TRUST_CONTROL_POINTS } from '../data';
import { OnboardingTrustBlock } from '@/features/onboarding-system/components/OnboardingTrustBlock';

const settingsStates: SettingsFlowState[] = [
  'profile',
  'guardians',
  'contacts',
  'sos',
  'pin',
  'privacy',
  'notifications',
  'journey',
  'fake-call',
  'evidence',
  'protection',
  'accessibility',
  'reassurance',
  'account',
  'return-home',
];

export function SettingsFlowShell() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [safePin, setSafePin] = useState('••••');
  const [safeWord, setSafeWord] = useState('Blue door');
  const [sosSensitivity, setSosSensitivity] = useState<'gentle' | 'balanced' | 'responsive'>('balanced');
  const [quietAlerts, setQuietAlerts] = useState(true);
  const [journeyMonitoring, setJourneyMonitoring] = useState(true);
  const [fakeCallVoice, setFakeCallVoice] = useState('Calm friend');
  const [guardianAction, setGuardianAction] = useState('No recent changes');
  const [pinAction, setPinAction] = useState('Protected and ready');
  const navigate = useNavigate();

  const activeState = settingsStates[activeIndex];
  const canAdvance = activeIndex < settingsStates.length - 1;
  const stepMeta = useMemo(() => SETTINGS_FLOW_STEPS.find((step) => step.id === activeState) ?? SETTINGS_FLOW_STEPS[0], [activeState]);

  const advance = () => {
    if (!canAdvance) {
      return;
    }
    setActiveIndex((current) => Math.min(current + 1, settingsStates.length - 1));
  };

  const back = () => setActiveIndex((current) => Math.max(current - 1, 0));
  const reset = () => setActiveIndex(0);
  const goHome = () => navigate(ROUTES.future.home);

  return (
    <motion.section className="flex flex-1 flex-col gap-6" variants={staggerContainer} initial="hidden" animate="show">
      <ScreenTemplate
        eyebrow="Privacy and trust"
        title="Settings"
        description="A private, premium safety-preferences surface for guardians, alerts, evidence, and protective defaults without the feel of a generic settings dashboard."
        actions={<Badge tone="primary">{stepMeta.title}</Badge>}
      >
        <motion.div variants={staggerItem} className="w-full">
          <div className="flex gap-3 overflow-x-auto pb-2 md:hidden">
            {SETTINGS_FLOW_STEPS.map((step, index) => (
              <div
                key={step.id}
                className={`flex-shrink-0 rounded-2xl px-4 py-2 ${index === activeIndex ? 'bg-primary/10 text-primary' : 'bg-surface text-muted'}`}
              >
                <div className="text-sm font-semibold">{step.title}</div>
                <div className="text-xs mt-1 text-muted">{step.detail}</div>
              </div>
            ))}
          </div>

          <div className="hidden md:grid gap-3 md:grid-cols-3 xl:grid-cols-5">
            {SETTINGS_FLOW_STEPS.map((step, index) => (
              <StepRail key={step.id} title={step.title} detail={step.detail} active={index === activeIndex} complete={index < activeIndex} />
            ))}
          </div>
        </motion.div>
      </ScreenTemplate>

      <SectionContainer title="Personal safety profile" description="A calm summary of how SafeWave should protect the user day to day.">
        <div className="grid gap-6 md:grid-cols-[1fr_0.95fr]">
          <Card className="space-y-4 p-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-semibold text-primary">SW</div>
              <div>
                <div className="text-lg font-semibold text-text">Your safety profile</div>
                <p className="mt-1 text-sm leading-6 text-muted">A concise, personal summary that centers your needs — guarded, private, and calm.</p>
              </div>
              <div className="ml-auto">
                <Badge tone="success">Private</Badge>
              </div>
            </div>

            <Surface className="px-4 py-3">
              <div className="grid gap-3">
                {PERSONAL_SAFETY_POINTS.map((point) => (
                  <div key={point.label} className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-xl bg-surface-muted flex items-center justify-center text-sm font-semibold text-muted">•</div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.16em] text-muted">{point.label}</div>
                      <div className="text-sm font-medium text-text">{point.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Surface>

            <OnboardingTrustBlock
              title="Safety posture"
              description="The defaults are calm, protective, and deliberately restrained."
              points={TRUST_CONTROL_POINTS}
              tone="primary"
            />
          </Card>

          <div className="space-y-4">
            <Card className="space-y-3 p-5">
              <div className="text-base font-semibold text-text">Calm security reassurance</div>
              <p className="text-sm leading-6 text-muted">Plain language reduces pressure while keeping the controls trustworthy.</p>
              <div className="space-y-2">
                {SECURITY_REASSURANCE_POINTS.map((point) => (
                  <div key={point} className="text-sm leading-6 text-muted">{point}</div>
                ))}
              </div>
            </Card>

            <Card className="p-5">
              <div className="text-sm text-muted">Profile detail</div>
              <Surface className="mt-3 px-4 py-3 text-sm leading-6 text-muted">No personal data leaves the device.</Surface>
            </Card>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer title="Trusted guardian management" description="Control trusted people without making the page feel like an admin console.">
        <div className="grid gap-4 md:grid-cols-[1fr_0.9fr]">
          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Emergency contact preferences</div>
            <div className="space-y-2">
              {CONTACT_PREFS.map((contact) => (
                <div key={contact.label} className="flex items-center justify-between gap-3 px-3 py-2 rounded-md bg-surface">
                  <div>
                    <div className="text-sm font-medium text-text">{contact.label}</div>
                    <div className="text-sm text-muted">{contact.detail}</div>
                  </div>
                  <div className="text-sm text-muted">Trusted</div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Trusted guardian actions</div>
            <p className="text-sm leading-6 text-muted">Quick controls that feel personal and lightweight.</p>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => setGuardianAction('Guardian draft prepared')}>Add guardian</Button>
              <Button variant="secondary" onClick={() => setGuardianAction('Permissions preview updated')}>Review permissions</Button>
              <Button variant="ghost" onClick={() => setGuardianAction('Guardian labels softened')}>Quiet rename</Button>
            </div>
            <div className="mt-2 text-sm text-muted">{guardianAction}</div>
          </Card>
        </div>
      </SectionContainer>

      <SectionContainer title="SOS and notification preferences" description="Emergency behavior stays understandable and calm.">
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="space-y-4 p-6">
            <div className="text-base font-semibold text-text">SOS sensitivity</div>
            <p className="text-sm leading-6 text-muted">How quickly the emergency flow should react. Choose a posture that matches your comfort.</p>
            <div className="flex items-center gap-3 mt-2">
              {(['gentle', 'balanced', 'responsive'] as const).map((mode) => (
                <Button key={mode} variant={sosSensitivity === mode ? 'primary' : 'secondary'} onClick={() => setSosSensitivity(mode)}>
                  {mode[0].toUpperCase() + mode.slice(1)}
                </Button>
              ))}
            </div>
            <div className="mt-3 text-sm text-muted">Current: <span className="font-medium text-text">{sosSensitivity}</span></div>
          </Card>

          <Card className="space-y-4 p-6">
            <div className="text-base font-semibold text-text">Quiet notifications</div>
            <p className="text-sm leading-6 text-muted">Alerts that respect your attention and privacy.</p>
            <div className="space-y-3 mt-3">
              <ToggleRow label="Quiet alerts" detail="Reduce attention-grabbing notifications" enabled={quietAlerts} onToggle={() => setQuietAlerts((current) => !current)} />
              <ToggleRow label="Journey monitoring" detail="Keep protected travel on" enabled={journeyMonitoring} onToggle={() => setJourneyMonitoring((current) => !current)} />
            </div>
          </Card>
        </div>
      </SectionContainer>

      <SectionContainer title="Safe PIN / safe-word setup" description="Private access cues that help the user feel secure without overcomplicating the flow.">
        <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Safe PIN / safe-word setup</div>
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted">Safe PIN</div>
                <Input value={safePin} onChange={(event) => setSafePin(event.target.value)} />
              </div>
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted">Safe word</div>
                <Input value={safeWord} onChange={(event) => setSafeWord(event.target.value)} />
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => setPinAction('PIN update prepared')}>Change PIN</Button>
              <Button variant="secondary" onClick={() => setPinAction('Safe-word updated locally')}>Edit safe-word</Button>
            </div>
            <Surface className="px-4 py-3 text-sm leading-6 text-muted">{pinAction}</Surface>
          </Card>

          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Emergency accessibility options</div>
            <p className="text-sm leading-6 text-muted">Fast access stays available for moments under stress.</p>
            <div className="grid gap-3">
              <Surface className="px-4 py-3 text-sm leading-6 text-muted">Large emergency actions</Surface>
              <Surface className="px-4 py-3 text-sm leading-6 text-muted">One-handed control spacing</Surface>
              <Surface className="px-4 py-3 text-sm leading-6 text-muted">High-contrast safety labels</Surface>
            </div>
          </Card>
        </div>
      </SectionContainer>

      <SectionContainer title="Journey, fake-call, and evidence privacy" description="Specialized behavior for protected travel, discreet escape, and incident records.">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.9fr_0.9fr]">
          <Card className="space-y-4 p-6">
            <div className="text-base font-semibold text-text">Journey monitoring</div>
            <p className="text-sm leading-6 text-muted">Travel oversight stays calm and non-invasive.</p>
            <div className="mt-2 text-sm text-muted">Monitoring while moving: <span className="font-medium text-text">{journeyMonitoring ? 'Enabled' : 'Disabled'}</span></div>
          </Card>
          <Card className="space-y-4 p-5">
            <div className="text-base font-semibold text-text">Fake-call</div>
            <p className="text-sm leading-6 text-muted">Keep the escape experience believable and discreet.</p>
            <Input value={fakeCallVoice} onChange={(event) => setFakeCallVoice(event.target.value)} />
            <div className="mt-2 text-sm text-muted">Caller voice: <span className="font-medium text-text">{fakeCallVoice}</span></div>
          </Card>
          <Card className="space-y-4 p-5">
            <div className="text-base font-semibold text-text">Evidence privacy</div>
            <p className="text-sm leading-6 text-muted">Incident material remains private and controlled by default.</p>
            <div className="space-y-2">
              <StatusRow label="Vault visibility" value="Restricted" tone="primary" />
              <StatusRow label="Guardian review" value="Allowed later" tone="neutral" />
            </div>
          </Card>
        </div>
      </SectionContainer>

      <SectionContainer title="App protection and account safety" description="Protective state and account confidence, kept quiet and understandable.">
        <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">App protection state</div>
            <div className="grid gap-3 md:grid-cols-3">
              <StatusRow label="Lock state" value="On" tone="success" />
              <StatusRow label="Privacy mode" value="Quiet" tone="primary" />
              <StatusRow label="Recovery access" value="Ready" tone="neutral" />
            </div>
          </Card>
          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Account safety overview</div>
            <p className="text-sm leading-6 text-muted">A stable summary of the app’s protective posture, without an enterprise dashboard feel.</p>
            <div className="flex flex-wrap gap-3">
              <Badge tone="success">Protected</Badge>
              <Badge tone="primary">Private first</Badge>
              <Badge tone="neutral">No backend sync</Badge>
            </div>
          </Card>
        </div>
      </SectionContainer>

      <SectionContainer title="Return-to-home transition" description="Close settings and return to the main SafeWave safety surface.">
        <Card className="space-y-4 p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-base font-semibold text-text">Return home</div>
              <p className="mt-1 text-sm leading-6 text-muted">The settings experience ends quietly and returns the user to the home dashboard.
              </p>
            </div>
            <Badge tone="primary">Ready</Badge>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={goHome}>Return home</Button>
            <Button variant="secondary" asChild>
              <Link to={ROUTES.future.guardian}>Open guardian</Link>
            </Button>
          </div>
        </Card>
      </SectionContainer>

      <SectionContainer title="Flow controls" description="Advance the settings surface through its calm, structured stages.">
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={back} disabled={activeIndex === 0}>Back</Button>
          <Button onClick={advance} disabled={!canAdvance}>{canAdvance ? 'Advance stage' : 'Final state reached'}</Button>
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

function ToggleRow({ label, detail, enabled, onToggle }: { label: string; detail: string; enabled: boolean; onToggle: () => void }) {
  return (
    <Surface className="space-y-3 px-4 py-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-text">{label}</div>
          <div className="text-sm text-muted">{detail}</div>
        </div>
        <Button variant={enabled ? 'primary' : 'secondary'} onClick={onToggle}>{enabled ? 'On' : 'Off'}</Button>
      </div>
    </Surface>
  );
}

function StatusRow({ label, value, tone }: { label: string; value: string; tone: 'neutral' | 'primary' | 'success' }) {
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
