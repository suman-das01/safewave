import { useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Link } from 'react-router-dom';
import { Surface } from '@/components/ui/Surface';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { OnboardingTrustBlock } from '@/features/onboarding-system/components/OnboardingTrustBlock';
import { guardianStatuses, quickEmergencyTools, trustedContacts } from '../data';
import { HomeSectionCard } from './HomeSectionCard';
import { HoldToActivateSOS } from './HoldToActivateSOS';

export function HomeDashboard() {
  const [safeCheckInMinutes, setSafeCheckInMinutes] = useState(26);
  const [safeCheckInState, setSafeCheckInState] = useState('Awaiting confirmation');

  return (
    <div className="space-y-6">
      <SectionContainer
        title="Safety operating system"
        description="A calm, serious home dashboard built to feel protective the moment the user opens the app."
      >
        <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
          <HoldToActivateSOS />

          <div className="space-y-4">
            <HomeSectionCard title="Emergency state preview" description="What the system will show if SOS is ever armed." badge="Preview">
              <div className="grid gap-3">
                <Surface className="flex items-center justify-between px-4 py-3">
                  <div>
                    <div className="text-sm font-semibold text-text">Countdown</div>
                    <div className="text-sm text-muted">10 seconds before escalation</div>
                  </div>
                  <Badge tone="danger">Active</Badge>
                </Surface>
                <Surface className="flex items-center justify-between px-4 py-3">
                  <div>
                    <div className="text-sm font-semibold text-text">Location sharing</div>
                    <div className="text-sm text-muted">Enabled for trusted contacts only</div>
                  </div>
                  <Badge tone="primary">Ready</Badge>
                </Surface>
                <Surface className="flex items-center justify-between px-4 py-3">
                  <div>
                    <div className="text-sm font-semibold text-text">Evidence backup</div>
                    <div className="text-sm text-muted">Encrypted and timestamped later</div>
                  </div>
                  <Badge tone="neutral">Queued</Badge>
                </Surface>
              </div>
            </HomeSectionCard>

            <HomeSectionCard title="Guardian quick status" description="Trusted people and their current response posture." badge="Live-style preview">
              <div className="grid gap-2">
                {guardianStatuses.map((guardian) => (
                  <Surface key={guardian.name} className="flex items-center justify-between px-4 py-3">
                    <div>
                      <div className="text-sm font-semibold text-text">{guardian.name}</div>
                      <div className="text-sm text-muted">Guardian contact</div>
                    </div>
                    <Badge tone={guardian.tone}>{guardian.status}</Badge>
                  </Surface>
                ))}
              </div>
            </HomeSectionCard>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer title="Journey and safety support" description="Core surfaces the user may rely on during daily travel and stressful moments.">
        <div className="grid gap-4 lg:grid-cols-2">
          <HomeSectionCard title="Current journey" description="A quiet snapshot of the user’s most recent protected trip." badge="Today">
            <div className="space-y-3">
              <Card className="space-y-2 p-4">
                <div className="text-sm font-semibold text-text">Trip to home</div>
                <p className="text-sm leading-6 text-muted">Arrived 12 minutes ago from City Library. Check-in window completed.</p>
              </Card>
              <div className="grid gap-3 sm:grid-cols-2">
                <Surface className="px-4 py-3">
                  <div className="text-xs uppercase tracking-[0.2em] text-muted">Route state</div>
                  <div className="mt-1 text-sm font-semibold text-text">On track</div>
                </Surface>
                <Surface className="px-4 py-3">
                  <div className="text-xs uppercase tracking-[0.2em] text-muted">Battery</div>
                  <div className="mt-1 text-sm font-semibold text-text">68%</div>
                </Surface>
              </div>
            </div>
          </HomeSectionCard>

          <HomeSectionCard title="Safe check-in" description="A soft, reassuring reminder to confirm safety without pressure." badge="Gentle">
            <div className="space-y-4">
              <Surface className="space-y-2 px-4 py-3">
                <div className="text-sm font-semibold text-text">Next check-in in {safeCheckInMinutes} min</div>
                <p className="text-sm leading-6 text-muted">If the user does not respond, SafeWave will prepare a quiet follow-up later.</p>
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">{safeCheckInState}</div>
              </Surface>
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => {
                    setSafeCheckInState('Safe confirmed');
                  }}
                >
                  Mark safe
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSafeCheckInMinutes(18);
                    setSafeCheckInState('Check-in adjusted');
                  }}
                >
                  Edit check-in
                </Button>
              </div>
            </div>
          </HomeSectionCard>
        </div>
      </SectionContainer>

      <SectionContainer title="Recovery and trusted network" description="A calmer area for after an incident or a difficult trip.">
        <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
          <HomeSectionCard title="Recovery shortcut" description="A fast path into grounding and support after pressure has passed." badge="Calm">
            <div className="space-y-3">
              <Surface className="px-4 py-3">
                <div className="text-sm font-semibold text-text">Breathing reset</div>
                <p className="text-sm leading-6 text-muted">A future calm view will help the user slow down without overwhelming them.</p>
              </Surface>
              <Button variant="secondary" className="w-full sm:w-auto" asChild>
                <Link to="/journey">Open journey mode</Link>
              </Button>
              <Button variant="secondary" className="w-full sm:w-auto" asChild>
                <Link to="/recovery">Open recovery</Link>
              </Button>
              <Button variant="ghost" asChild className="w-full sm:w-auto">
                <Link to="/report">Open incident report</Link>
              </Button>
            </div>
          </HomeSectionCard>

          <HomeSectionCard title="Trusted contacts preview" description="Only the people the user chose are shown here." badge="Private">
            <div className="grid gap-2 md:grid-cols-3">
              {trustedContacts.map((contact) => (
                <Surface key={contact.name} className="space-y-2 px-4 py-3">
                  <div className="text-sm font-semibold text-text">{contact.name}</div>
                  <div className="text-sm text-muted">{contact.relation}</div>
                  <Badge tone="neutral">{contact.priority}</Badge>
                </Surface>
              ))}
            </div>
          </HomeSectionCard>
        </div>
      </SectionContainer>

      <SectionContainer title="Safety insights and quick tools" description="Small, useful information without turning the page into a normal dashboard.">
        <div className="grid gap-4 xl:grid-cols-[1fr_0.95fr]">
          <HomeSectionCard title="Safety insights" description="Simple context that helps the user understand their current state." badge="Insights">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: 'Quiet mode', value: 'Enabled' },
                { label: 'Journey streak', value: '7 safe trips' },
                { label: 'Risk bias', value: 'Low' },
              ].map((item) => (
                <Surface key={item.label} className="space-y-1 px-4 py-3 text-center">
                  <div className="text-xs uppercase tracking-[0.2em] text-muted">{item.label}</div>
                  <div className="text-lg font-semibold text-text">{item.value}</div>
                </Surface>
              ))}
            </div>
          </HomeSectionCard>

          <HomeSectionCard title="Quick emergency tools" description="Shortcuts for high-stress moments, kept visually quiet and restrained." badge="Tools">
            <div className="grid gap-2">
              {quickEmergencyTools.map((tool) => (
                <Surface key={tool.label} className="flex items-center justify-between px-4 py-3">
                  <div>
                    <div className="text-sm font-semibold text-text">{tool.label}</div>
                    <div className="text-sm text-muted">{tool.description}</div>
                  </div>
                  <Badge tone={tool.disabled ? 'neutral' : 'primary'}>{tool.disabled ? 'Soon' : 'Ready'}</Badge>
                </Surface>
              ))}
            </div>
          </HomeSectionCard>
        </div>
      </SectionContainer>

      <OnboardingTrustBlock
        title="Why this page feels different"
        description="It does not behave like a normal dashboard. It is structured like a safety operating system: focused, calm, and immediately actionable."
        points={['SOS dominates the screen', 'Stress-aware hierarchy', 'One-handed mobile interactions', 'Private and realistic by design']}
        tone="primary"
      />
    </div>
  );
}
