import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';

type SOSCountdownCardProps = {
  progress: number;
  armed: boolean;
  onHoldStart: () => void;
  onHoldEnd: () => void;
  onHoldCancel: () => void;
  onPreview: () => void;
};

const RING_LENGTH = 264;

export function SOSCountdownCard({ progress, armed, onHoldStart, onHoldEnd, onHoldCancel, onPreview }: SOSCountdownCardProps) {
  const label = armed ? 'Activated' : progress > 0.98 ? 'Completed' : progress > 0 ? 'Holding' : 'Idle';
  const ringDashOffset = RING_LENGTH - RING_LENGTH * Math.max(progress, armed ? 1 : 0);

  return (
    <Card className="relative overflow-hidden border-danger/20 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.18),rgba(220,38,38,0.08)_34%,rgba(17,24,39,0.04)_62%,rgba(255,255,255,0)_100%)] p-5 shadow-float md:p-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(248,113,113,0.12),transparent_55%)]" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        style={{ backgroundImage: 'radial-gradient(circle at 18% 22%, rgba(255,255,255,0.05), transparent 12%), radial-gradient(circle at 78% 28%, rgba(248,113,113,0.08), transparent 14%), radial-gradient(circle at 52% 84%, rgba(255,255,255,0.035), transparent 16%)' }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="space-y-2">
          <Badge tone="danger" className="w-fit">
            Hold to activate
          </Badge>
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-text md:text-3xl">Emergency activation countdown</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted">The user holds the SOS button to enter the emergency flow. It should feel serious, tactile, and calm under stress.</p>
          </div>
        </div>
        <Badge tone={armed ? 'success' : progress > 0 ? 'danger' : 'neutral'}>{label}</Badge>
      </div>

      <motion.div className="relative mx-auto mt-6 flex w-full max-w-[24rem] flex-col items-center gap-4 sm:max-w-[26rem]">
        <div className="relative w-full py-3 sm:py-4">
          <motion.div
            className="absolute inset-0 rounded-full bg-danger/10 blur-3xl"
            animate={armed ? { scale: [0.92, 1.05, 0.96], opacity: [0.5, 0.75, 0.52] } : progress > 0 ? { scale: [0.96, 1.02, 0.98], opacity: [0.34, 0.58, 0.36] } : { scale: 0.94, opacity: 0.22 }}
            transition={{ duration: armed ? 1.4 : 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute inset-[9%] rounded-full border border-danger/18"
            animate={{ scale: armed ? [0.98, 1.03, 0.98] : progress > 0 ? [0.97, 1.02, 0.98] : 1, opacity: armed ? [0.45, 0.92, 0.45] : 0.72 }}
            transition={{ duration: armed ? 1.2 : 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />

          <svg aria-hidden="true" className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" />
            <motion.circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="rgba(248,113,113,0.98)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={RING_LENGTH}
              strokeDashoffset={ringDashOffset}
              animate={{ strokeDashoffset: armed ? 0 : ringDashOffset }}
              transition={{ duration: armed ? 0.2 : 0.08, ease: 'easeOut' }}
            />
          </svg>

          <button
            type="button"
            onPointerDown={onHoldStart}
            onPointerUp={onHoldEnd}
            onPointerLeave={onHoldCancel}
            onTouchCancel={onHoldCancel}
            className={cn(
              'relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-full border border-danger/25 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.18),rgba(248,113,113,0.1)_32%,rgba(220,38,38,0.94)_68%,rgba(127,29,29,0.98)_100%)] px-6 text-center text-white shadow-[0_20px_70px_rgba(127,29,29,0.45)] transition-all duration-300 ease-out active:scale-[0.985]',
              armed && 'border-success/25 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.16),rgba(74,222,128,0.14)_28%,rgba(22,163,74,0.94)_72%,rgba(20,83,45,0.98)_100%)] shadow-[0_20px_70px_rgba(20,83,45,0.36)]',
            )}
          >
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_16%,rgba(255,255,255,0.26),transparent_28%)] opacity-85"
              animate={{ opacity: armed ? [0.45, 0.9, 0.45] : progress > 0 ? [0.5, 0.72, 0.52] : 0.78 }}
              transition={{ duration: armed ? 1.5 : 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.span
              aria-hidden="true"
              className="absolute inset-6 rounded-full border border-white/12 bg-white/6 backdrop-blur-md"
              animate={{ scale: armed ? [1, 1.03, 1] : progress > 0 ? [0.98, 1.02, 0.995] : 1 }}
              transition={{ duration: armed ? 1.1 : 0.7, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span className="relative space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-[0.3em] opacity-90">{armed ? 'SOS armed' : progress > 0 ? 'Hold steady' : 'Hold to activate'}</span>
              <span className="block text-4xl font-semibold tracking-tight md:text-5xl">SOS</span>
            </span>
          </button>

          <motion.div
            className="pointer-events-none absolute inset-[6%] rounded-full border border-danger/10"
            animate={{ scale: armed ? [0.98, 1.02, 0.985] : progress > 0 ? 1.02 : 1, opacity: armed ? [0.55, 0.9, 0.55] : 0.72 }}
            transition={{ duration: armed ? 1.2 : 0.25, repeat: armed ? Infinity : 0, ease: 'easeInOut' }}
          />
          <motion.div
            className="pointer-events-none absolute inset-[1.25rem] rounded-full border border-white/10"
            animate={{ rotate: armed ? -360 : 0, opacity: progress > 0 ? 0.82 : 0.42 }}
            transition={{ duration: armed ? 7 : 0.7, repeat: armed ? Infinity : 0, ease: 'linear' }}
          />
        </div>

        <div className="w-full space-y-2 rounded-[1.5rem] border border-border/70 bg-surface/88 px-4 py-4 shadow-soft backdrop-blur-md sm:px-5">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            <span>Countdown</span>
            <motion.span animate={{ scale: progress > 0 ? [1, 1.08, 1] : 1 }} transition={{ duration: 0.35, repeat: progress > 0 ? Infinity : 0 }}>
              {Math.round(progress * 100)}%
            </motion.span>
          </div>
          <div className="relative h-2.5 overflow-hidden rounded-full bg-elevated">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,rgba(248,113,113,0.92),rgba(239,68,68,1),rgba(127,29,29,0.98))] shadow-[0_0_24px_rgba(248,113,113,0.38)]"
              animate={{ width: `${Math.max(progress * 100, armed ? 100 : 0)}%` }}
              transition={{ duration: armed ? 0.35 : 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.div
              className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.28),transparent)]"
              animate={{ x: progress > 0 ? ['-40%', '115%'] : '-30%' }}
              transition={{ duration: armed ? 1.2 : 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <p className="text-sm leading-6 text-muted">Press and hold to begin the active SOS experience.</p>
          <Button variant={armed ? 'secondary' : 'danger'} className="w-full sm:w-auto" onClick={onPreview}>
            {armed ? 'Reset hold preview' : 'Preview countdown'}
          </Button>
        </div>
      </motion.div>
    </Card>
  );
}
