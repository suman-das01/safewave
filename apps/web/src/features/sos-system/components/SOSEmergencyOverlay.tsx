import { AnimatePresence, motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Surface } from '@/components/ui/Surface';
import { cn } from '@/lib/cn';
import type { SosFlowState } from '@/types/sos';

type SOSEmergencyOverlayProps = {
  activeState: SosFlowState;
};

const stateMeta: Record<SosFlowState, { title: string; detail: string; tone: 'danger' | 'primary' | 'success' | 'neutral' }> = {
  countdown: { title: 'Hold to activate', detail: 'Emergency countdown is ready', tone: 'danger' },
  'activation-transition': { title: 'Activating SOS', detail: 'Emergency mode is starting', tone: 'danger' },
  active: { title: 'Emergency active', detail: 'Primary safety response is live', tone: 'danger' },
  'guardian-notifying': { title: 'Notifying guardians', detail: 'Trusted contacts are being prepared', tone: 'primary' },
  timeline: { title: 'Recording timeline', detail: 'Events are being organized', tone: 'primary' },
  'ai-guidance': { title: 'Guidance placeholder', detail: 'Calm support will appear here', tone: 'neutral' },
  'evidence-recording': { title: 'Evidence recording', detail: 'Secure backup state is visible', tone: 'primary' },
  pulse: { title: 'Live pulse', detail: 'Emergency heartbeat is visible', tone: 'danger' },
  resolved: { title: 'All clear', detail: 'The emergency can be closed safely', tone: 'success' },
  'recovery-transition': { title: 'Moving to recovery', detail: 'Transitioning into calm support', tone: 'success' },
};

export function SOSEmergencyOverlay({ activeState }: SOSEmergencyOverlayProps) {
  const meta = stateMeta[activeState];

  return (
    <AnimatePresence mode="wait">
      <motion.div key={activeState} initial={{ opacity: 0, y: 14, filter: 'blur(2px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -10, filter: 'blur(2px)' }} transition={{ duration: 0.22 }}>
        <Card className={cn('relative overflow-hidden space-y-4 border-border/70 bg-surface/82 p-5 md:p-6', activeState === 'active' && 'border-danger/20 bg-danger/6')}>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-70"
            animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            style={{ backgroundImage: 'radial-gradient(circle at 15% 25%, rgba(248,113,113,0.16), transparent 18%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05), transparent 18%), radial-gradient(circle at 55% 88%, rgba(248,113,113,0.08), transparent 20%)' }}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(248,113,113,0.1),transparent_50%)]" />

          <div className="relative flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-text md:text-3xl">{meta.title}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{meta.detail}</p>
            </div>
            <Badge tone={meta.tone}>{activeState}</Badge>
          </div>

          <div className="relative grid gap-3 md:grid-cols-3">
            <SurfaceStat label="Session" value="Active" tone={meta.tone} />
            <SurfaceStat label="Sharing" value={activeState === 'resolved' ? 'Closed' : 'Prepared'} tone={meta.tone} />
            <SurfaceStat label="Safety state" value={activeState === 'recovery-transition' ? 'Recovering' : 'Protected'} tone={meta.tone} />
          </div>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
}

function SurfaceStat({ label, value, tone }: { label: string; value: string; tone: 'danger' | 'primary' | 'success' | 'neutral' }) {
  return (
    <div className={cn('rounded-2xl border px-4 py-3 shadow-soft backdrop-blur-sm', tone === 'danger' ? 'border-danger/15 bg-danger/8' : tone === 'success' ? 'border-success/15 bg-success/8' : 'border-border/70 bg-surface/78')}>
      <div className="text-xs uppercase tracking-[0.2em] text-muted">{label}</div>
      <div className="mt-1 text-sm font-semibold text-text">{value}</div>
    </div>
  );
}
