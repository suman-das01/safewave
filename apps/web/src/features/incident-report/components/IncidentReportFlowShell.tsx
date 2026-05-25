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
import type { IncidentReportFlowStage } from '@/types/incidentReport';
import { EVIDENCE_RECORDS, INCIDENT_FLOW_STEPS, INCIDENT_TIMELINE } from '../data';

const flowStages: IncidentReportFlowStage[] = ['summary', 'vault', 'writing', 'review', 'export'];

export function IncidentReportFlowShell() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [incidentTitle, setIncidentTitle] = useState('Private incident note');
  const [incidentNotes, setIncidentNotes] = useState(
    'Write a neutral account of what happened, where it happened, and what evidence is attached.',
  );
  const [vaultOpen, setVaultOpen] = useState(true);
  const [timelineOpen, setTimelineOpen] = useState(true);
  const [exportOpen, setExportOpen] = useState(false);
  const navigate = useNavigate();

  const activeStage = flowStages[activeIndex];
  const canAdvance = activeIndex < flowStages.length - 1;

  const stepMeta = useMemo(
    () => INCIDENT_FLOW_STEPS.find((step) => step.id === activeStage) ?? INCIDENT_FLOW_STEPS[0],
    [activeStage],
  );

  const advance = () => {
    if (!canAdvance) {
      return;
    }
    setActiveIndex((current) => Math.min(current + 1, flowStages.length - 1));
  };

  const back = () => setActiveIndex((current) => Math.max(current - 1, 0));
  const reset = () => setActiveIndex(0);
  const goRecovery = () => navigate(ROUTES.future.recovery);

  return (
    <motion.section className="flex flex-1 flex-col gap-6 pb-28" variants={staggerContainer} initial="hidden" animate="show">
      <ScreenTemplate
        eyebrow="Private incident records"
        title="Incident Report & Evidence Vault"
        description="A serious, secure, and calm space for summarizing an incident, holding evidence, and preparing a private report without looking like storage software or an admin console."
        actions={<Badge tone="primary">{stepMeta.title}</Badge>}
      >
        <motion.div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]" variants={staggerItem}>
          <Card className="relative overflow-hidden border-border/60 bg-surface/80 p-6 shadow-calm backdrop-blur-sm md:p-7">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/12 via-transparent to-info/10" aria-hidden="true" />
            <div className="relative flex flex-col gap-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-2xl space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge tone="danger">Secure workspace</Badge>
                    <Badge tone="neutral">Emotional record</Badge>
                    <Badge tone="primary">Private export</Badge>
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted">Incident summary</div>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-text md:text-3xl">A protected workspace for a serious incident record.</h2>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-muted md:text-base">
                      The page is organized as a private, cinematic record room: summary first, then evidence, then the report narrative and export handoff.
                    </p>
                  </div>
                </div>
                <div className="grid gap-2 sm:min-w-44">
                  <MiniStat label="Visibility" value="Private" />
                  <MiniStat label="Recovery link" value="Ready" />
                  <MiniStat label="Vault state" value="Protected" />
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {INCIDENT_FLOW_STEPS.map((step, index) => (
                  <StepRail key={step.id} title={step.title} detail={step.detail} active={index === activeIndex} complete={index < activeIndex} compact />
                ))}
              </div>
            </div>
          </Card>

          <Card className="sticky top-24 space-y-4 border-border/60 bg-surface/80 p-5 shadow-calm backdrop-blur-sm md:p-6 xl:self-start">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">Sticky report actions</div>
                <div className="mt-2 text-lg font-semibold text-text">Keep the record moving</div>
                <p className="mt-2 text-sm leading-6 text-muted">A quiet action column stays visible while you review the incident, attach evidence, or move into recovery.</p>
              </div>
              <Badge tone="success">Secure</Badge>
            </div>
            <div className="grid gap-3">
              <Button className="w-full" onClick={advance} disabled={!canAdvance}>
                {canAdvance ? 'Advance report stage' : 'Final stage reached'}
              </Button>
              <Button variant="secondary" className="w-full" onClick={goRecovery}>
                Open recovery handoff
              </Button>
              <Button variant="ghost" className="w-full" onClick={reset}>
                Reset review
              </Button>
            </div>
            <Surface className="space-y-3 px-4 py-4">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Privacy reassurance</div>
              <div className="text-sm leading-6 text-muted">No backend logic, no live uploads, and no public sharing. The report remains a local private workspace.</div>
            </Surface>
          </Card>
        </motion.div>
      </ScreenTemplate>

      <SectionContainer title="Incident summary screen" description="A calm overview that frames the incident as a private, structured record.">
        <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
          <Card className="space-y-5 p-5 md:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Summary status</div>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-text">{incidentTitle}</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                  This screen stays focused on factual context, protected records, and the next safe step in the reporting flow.
                </p>
              </div>
              <Badge tone="success">Private record</Badge>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <MetricCard label="Case type" value="Incident" emphasis />
              <MetricCard label="Visibility" value="Private" />
              <MetricCard label="Status" value="Ready" />
            </div>

            <Surface className="space-y-4 px-4 py-4">
              <div className="flex flex-wrap gap-2">
                <Badge tone="neutral">Encrypted vault preview</Badge>
                <Badge tone="primary">Guardian aware</Badge>
                <Badge tone="success">Recovery linked</Badge>
              </div>
              <p className="text-sm leading-6 text-muted">The report editor is calm and direct so the user can keep a factual account without being pushed into a noisy admin workflow.</p>
            </Surface>
          </Card>

          <div className="grid gap-4">
            <Card className="space-y-4 p-5 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-base font-semibold text-text">Evidence encryption status</div>
                  <p className="mt-1 text-sm leading-6 text-muted">A quiet status surface that shows the vault is protected without performing any encryption work here.</p>
                </div>
                <Badge tone="primary">Monitored</Badge>
              </div>
              <div className="grid gap-3">
                <StatusRow label="At rest" value="Prepared" tone="success" />
                <StatusRow label="Access scope" value="Restricted" tone="primary" />
                <StatusRow label="Integrity check" value="Queued" tone="neutral" />
              </div>
            </Card>

            <Card className="space-y-4 p-5 md:p-6">
              <div className="text-base font-semibold text-text">Privacy reassurance</div>
              <div className="grid gap-2 text-sm leading-6 text-muted">
                <div className="rounded-2xl border border-border/60 bg-bg/50 px-4 py-3">The incident record stays locally controlled and emotionally restrained.</div>
                <div className="rounded-2xl border border-border/60 bg-bg/50 px-4 py-3">No live backend upload, sync, or public distribution is connected here.</div>
              </div>
            </Card>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer title="Evidence vault overview" description="The vault feels like a protected record set, not a general-purpose file browser.">
        <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <Card className="space-y-5 p-5 md:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="text-base font-semibold text-text">Secure evidence cards</div>
                <p className="mt-1 text-sm leading-6 text-muted">Concise evidence cards keep the vault readable and emotionally stable under pressure.</p>
              </div>
              <Badge tone="primary">Protected</Badge>
            </div>

            <button
              type="button"
              onClick={() => setVaultOpen((current) => !current)}
              className="flex w-full items-center justify-between rounded-3xl border border-border/60 bg-bg/50 px-4 py-4 text-left transition-colors hover:bg-elevated/60"
            >
              <div>
                <div className="text-sm font-semibold text-text">Modern upload zone</div>
                <p className="mt-1 text-sm leading-6 text-muted">A premium placeholder for protected capture and future media import.</p>
              </div>
              <Badge tone={vaultOpen ? 'primary' : 'neutral'}>{vaultOpen ? 'Expanded' : 'Collapsed'}</Badge>
            </button>

            <div className={`grid gap-3 transition-all duration-300 ${vaultOpen ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
              {EVIDENCE_RECORDS.map((record, index) => (
                <EvidenceCard key={record.title} record={record} index={index} />
              ))}
            </div>

            {vaultOpen ? (
              <Surface className="border-border/60 bg-bg/50 px-4 py-4">
                <div className="grid gap-3 md:grid-cols-3">
                  <VaultMetric label="Capture mode" value="Local placeholder" />
                  <VaultMetric label="Upload state" value="Secure preview" />
                  <VaultMetric label="Sharing" value="Locked down" />
                </div>
              </Surface>
            ) : null}
          </Card>

          <div className="grid gap-4">
            <Card className="space-y-3 p-5 md:p-6">
              <div className="text-base font-semibold text-text">Guardian evidence access state</div>
              <p className="text-sm leading-6 text-muted">Trusted contacts can be prepared for access without exposing the vault broadly.</p>
              <div className="flex flex-wrap gap-2">
                <Badge tone="neutral">Restricted</Badge>
                <Badge tone="primary">Guardian preview only</Badge>
              </div>
            </Card>

            <Card className="space-y-4 p-5 md:p-6">
              <div className="text-base font-semibold text-text">Secure upload state</div>
              <p className="text-sm leading-6 text-muted">Upload is represented as a local, secure placeholder. No real upload is connected.</p>
              <div className="rounded-3xl border border-dashed border-border/70 bg-gradient-to-br from-surface/70 to-bg/40 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-text">Drop evidence here</div>
                    <p className="mt-1 text-sm leading-6 text-muted">A modern vault zone for images, notes, or audio later.</p>
                  </div>
                  <Badge tone="success">Secure</Badge>
                </div>
                <div className="mt-4 grid gap-2">
                  <StatusRow label="Attach media" value="Disabled" tone="neutral" />
                  <StatusRow label="Vault sync" value="Pending" tone="primary" />
                  <StatusRow label="Secure handoff" value="Ready later" tone="success" />
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Vault metadata</div>
            <div className="grid gap-3 md:grid-cols-3">
              <MetricCard label="Timestamp" value="14:12 local" />
              <MetricCard label="Location record" value="Kept private" />
              <MetricCard label="Accuracy" value="Snapshot only" />
            </div>
          </Card>

          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Recovery handoff preview</div>
            <p className="text-sm leading-6 text-muted">The vault can transition into recovery without breaking the emotional tone of the workspace.</p>
            <Button variant="secondary" onClick={goRecovery}>
              View recovery handoff
            </Button>
          </Card>
        </div>
      </SectionContainer>

      <SectionContainer title="Incident timeline" description="A factual timeline keeps the reporting flow understandable and legally trustworthy.">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.82fr]">
          <Card className="space-y-4 p-5 md:p-6">
            <button
              type="button"
              onClick={() => setTimelineOpen((current) => !current)}
              className="flex w-full items-center justify-between rounded-3xl border border-border/60 bg-bg/50 px-4 py-4 text-left transition-colors hover:bg-elevated/60"
            >
              <div>
                <div className="text-base font-semibold text-text">Timeline</div>
                <p className="mt-1 text-sm leading-6 text-muted">A factual timeline with cinematic spacing and soft hierarchy.</p>
              </div>
              <Badge tone={timelineOpen ? 'primary' : 'neutral'}>{timelineOpen ? 'Expanded' : 'Collapsed'}</Badge>
            </button>

            <div className={`grid gap-3 transition-all duration-300 ${timelineOpen ? '' : 'opacity-70'}`}>
              {INCIDENT_TIMELINE.map((item, index) => (
                <TimelineRow key={item.label} item={item} index={index} />
              ))}
            </div>
          </Card>

          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Timeline context</div>
            <p className="text-sm leading-6 text-muted">The incident order stays visible without turning into a heavy process tracker.</p>
            <Surface className="space-y-3 px-4 py-4">
              <div className="text-xs uppercase tracking-[0.2em] text-muted">Current record tone</div>
              <div className="text-sm leading-6 text-text">Stable, factual, and emotionally serious.</div>
            </Surface>
          </Card>
        </div>
      </SectionContainer>

      <SectionContainer title="Incident report writing flow" description="A controlled note-taking surface for the incident narrative and emergency notes.">
        <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
          <Card className="space-y-5 p-5 md:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-base font-semibold text-text">Report draft</div>
                <p className="mt-1 text-sm leading-6 text-muted">Keep the language neutral, specific, and private. This is a writing surface, not a publishing tool.</p>
              </div>
              <Badge tone="primary">Drafting</Badge>
            </div>

            <div className="space-y-4">
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted">Incident title</div>
                <Input value={incidentTitle} onChange={(event) => setIncidentTitle(event.target.value)} />
              </div>
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted">Incident narrative</div>
                <Textarea value={incidentNotes} onChange={(event) => setIncidentNotes(event.target.value)} />
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <Surface className="px-4 py-3">
                <div className="text-xs uppercase tracking-[0.2em] text-muted">Tone</div>
                <div className="mt-1 text-sm font-semibold text-text">Factual</div>
              </Surface>
              <Surface className="px-4 py-3">
                <div className="text-xs uppercase tracking-[0.2em] text-muted">Context</div>
                <div className="mt-1 text-sm font-semibold text-text">Private</div>
              </Surface>
              <Surface className="px-4 py-3">
                <div className="text-xs uppercase tracking-[0.2em] text-muted">Status</div>
                <div className="mt-1 text-sm font-semibold text-text">Editable</div>
              </Surface>
            </div>
          </Card>

          <Card className="space-y-4 p-5 md:p-6">
            <div className="text-base font-semibold text-text">Emergency notes section</div>
            <p className="text-sm leading-6 text-muted">Short notes can capture what matters immediately after the event without making the page feel clinical.</p>
            <details className="group rounded-3xl border border-border/60 bg-bg/50 p-4 open:bg-elevated/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-text">
                Useful prompts
                <span className="text-muted transition-transform group-open:rotate-180">⌄</span>
              </summary>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-text">
                <li>What happened first?</li>
                <li>Who was nearby?</li>
                <li>What evidence should stay protected?</li>
              </ul>
            </details>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary">Add note</Button>
              <Button variant="ghost" onClick={() => setIncidentNotes('')}>Clear draft</Button>
            </div>
          </Card>
        </div>
      </SectionContainer>

      <SectionContainer title="Recovery-linked incident state" description="The report can move naturally into the calmer recovery view once the incident has been captured.">
        <Card className="space-y-5 p-5 md:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="text-base font-semibold text-text">Recovery handoff</div>
              <p className="mt-1 text-sm leading-6 text-muted">The incident record can stay attached to the recovery experience without forcing the user into a separate system.</p>
            </div>
            <Badge tone="success">Linked</Badge>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <StatusRow label="Current state" value="Protected" tone="success" />
            <StatusRow label="Next surface" value="Recovery" tone="primary" />
            <StatusRow label="User posture" value="Calm" tone="neutral" />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to={ROUTES.future.recovery}>Open recovery</Link>
            </Button>
            <Button variant="secondary" onClick={reset}>Reset review</Button>
          </div>
        </Card>
      </SectionContainer>

      <SectionContainer title="Export/share placeholder" description="The feature is intentionally not connected to real export or sharing.">
        <Card className="space-y-5 p-5 md:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="text-base font-semibold text-text">Controlled output preview</div>
              <p className="mt-1 text-sm leading-6 text-muted">Export and sharing are represented as a future placeholder only. Nothing leaves the device from this frontend surface.</p>
            </div>
            <Badge tone="neutral">Placeholder</Badge>
          </div>
          <button
            type="button"
            onClick={() => setExportOpen((current) => !current)}
            className="flex w-full items-center justify-between rounded-3xl border border-border/60 bg-bg/50 px-4 py-4 text-left transition-colors hover:bg-elevated/60"
          >
            <div>
              <div className="text-sm font-semibold text-text">Export area</div>
              <p className="mt-1 text-sm leading-6 text-muted">A secure, controlled preview for future output workflows.</p>
            </div>
            <Badge tone={exportOpen ? 'primary' : 'neutral'}>{exportOpen ? 'Expanded' : 'Collapsed'}</Badge>
          </button>
          {exportOpen ? (
            <div className="grid gap-3 md:grid-cols-3">
              <Button disabled>Prepare export</Button>
              <Button variant="secondary" disabled>Share with guardian</Button>
              <Button variant="secondary" disabled>Generate incident package</Button>
            </div>
          ) : null}
        </Card>
      </SectionContainer>

      <SectionContainer title="Privacy assurance surface" description="Small, direct reassurance that the experience is private by default and restrained by design.">
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.95fr_0.95fr]">
          <AssuranceCard title="Private by default" detail="The layout keeps records quiet and focused on the user’s own context." featured />
          <AssuranceCard title="No cloud-style clutter" detail="The design avoids file-browser patterns, bulk lists, and admin-panel framing." />
          <AssuranceCard title="Calm legal posture" detail="The wording remains factual, stable, and trustworthy without exaggeration." />
        </div>
      </SectionContainer>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border/60 bg-bg/90 px-4 py-3 backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-[var(--content-max-width)] gap-3">
          <Button variant="secondary" className="flex-1" onClick={back} disabled={activeIndex === 0}>Back</Button>
          <Button className="flex-1" onClick={advance} disabled={!canAdvance}>{canAdvance ? 'Advance' : 'Done'}</Button>
        </div>
      </div>
    </motion.section>
  );
}

function StepRail({ title, detail, active, complete, compact = false }: { title: string; detail: string; active: boolean; complete: boolean; compact?: boolean }) {
  return (
    <Surface className={`space-y-2 ${compact ? 'px-4 py-4' : 'px-4 py-3'} ${active ? 'border-primary/20 bg-primary/6' : ''}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm font-semibold text-text">{title}</div>
        <Badge tone={complete ? 'success' : active ? 'primary' : 'neutral'}>{active ? 'Current' : complete ? 'Done' : 'Next'}</Badge>
      </div>
      <p className="text-sm leading-6 text-muted">{detail}</p>
    </Surface>
  );
}

function MetricCard({ label, value, emphasis = false }: { label: string; value: string; emphasis?: boolean }) {
  return (
    <Surface className={`px-4 py-3 ${emphasis ? 'border-primary/20 bg-primary/6' : ''}`}>
      <div className="text-xs uppercase tracking-[0.2em] text-muted">{label}</div>
      <div className="mt-1 text-sm font-semibold text-text">{value}</div>
    </Surface>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <Surface className="border-border/60 bg-bg/55 px-4 py-3">
      <div className="text-xs uppercase tracking-[0.22em] text-muted">{label}</div>
      <div className="mt-1 text-sm font-semibold text-text">{value}</div>
    </Surface>
  );
}

function EvidenceCard({ record, index }: { record: { title: string; detail: string; tone: 'neutral' | 'primary' | 'success' }; index: number }) {
  const accentClass = index === 0 ? 'from-primary/12 to-transparent' : index === 1 ? 'from-info/12 to-transparent' : 'from-success/12 to-transparent';

  return (
    <Surface className="relative overflow-hidden border-border/60 bg-bg/55 p-4">
      <div className={`absolute inset-0 bg-gradient-to-br ${accentClass}`} aria-hidden="true" />
      <div className="relative space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-text">{record.title}</div>
            <p className="mt-1 text-sm leading-6 text-muted">{record.detail}</p>
          </div>
          <Badge tone={record.tone}>{record.tone}</Badge>
        </div>
        <div className="grid grid-cols-3 gap-2 text-xs text-muted">
          <div className="rounded-2xl border border-border/60 bg-surface/70 px-3 py-2">Protected</div>
          <div className="rounded-2xl border border-border/60 bg-surface/70 px-3 py-2">Local</div>
          <div className="rounded-2xl border border-border/60 bg-surface/70 px-3 py-2">Ready</div>
        </div>
      </div>
    </Surface>
  );
}

function VaultMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-surface/70 px-4 py-3">
      <div className="text-xs uppercase tracking-[0.2em] text-muted">{label}</div>
      <div className="mt-1 text-sm font-semibold text-text">{value}</div>
    </div>
  );
}

function TimelineRow({ item, index }: { item: { label: string; detail: string; time: string; state: 'complete' | 'current' | 'pending' }; index: number }) {
  return (
    <Surface className="relative overflow-hidden border-border/60 bg-bg/55 p-4">
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary/30 via-transparent to-transparent" aria-hidden="true" />
      <div className="relative flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-primary/70" aria-hidden="true" />
            <div className="text-sm font-semibold text-text">{item.label}</div>
          </div>
          <p className="text-sm leading-6 text-muted">{item.detail}</p>
        </div>
        <div className="flex items-center gap-3 md:flex-col md:items-end md:gap-2">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">{item.time}</div>
          <Badge tone={item.state === 'complete' ? 'success' : item.state === 'current' ? 'primary' : 'neutral'}>{item.state}</Badge>
        </div>
      </div>
      {index < 3 ? <div className="mt-4 h-px bg-border/60" aria-hidden="true" /> : null}
    </Surface>
  );
}

function StatusRow({ label, value, tone }: { label: string; value: string; tone: 'neutral' | 'primary' | 'success' }) {
  return (
    <Surface className="flex items-center justify-between gap-3 border-border/60 bg-bg/55 px-4 py-3">
      <div>
        <div className="text-sm font-semibold text-text">{label}</div>
        <div className="text-sm text-muted">Status line</div>
      </div>
      <Badge tone={tone}>{value}</Badge>
    </Surface>
  );
}

function AssuranceCard({ title, detail, featured = false }: { title: string; detail: string; featured?: boolean }) {
  return (
    <Card className={`space-y-3 p-5 md:p-6 ${featured ? 'border-primary/20 bg-primary/6 shadow-calm' : 'bg-surface/80'}`}>
      <div className="text-base font-semibold text-text">{title}</div>
      <p className="text-sm leading-6 text-muted">{detail}</p>
    </Card>
  );
}
