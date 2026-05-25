import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/cn';
import { ROUTES } from '@/constants/routes';

type HoldToActivateSOSProps = {
  onPreviewStateChange?: (armed: boolean) => void;
};

const HOLD_DURATION = 1400;
const RING_LENGTH = 264;

export function HoldToActivateSOS({ onPreviewStateChange }: HoldToActivateSOSProps) {
  const [progress, setProgress] = useState(0);
  const [armed, setArmed] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'hover' | 'press' | 'armed' | 'activated' | 'completed'>('idle');
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const settleRef = useRef<number | null>(null);

  useEffect(() => {
    onPreviewStateChange?.(armed);
  }, [armed, onPreviewStateChange]);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
      if (settleRef.current) {
        window.clearTimeout(settleRef.current);
      }
    };
  }, []);

  const stop = (preserveProgress = armed) => {
    setPressed(false);
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = null;
    startRef.current = null;
    if (!preserveProgress) {
      setProgress(0);
    }
    if (!armed) {
      setPhase((current) => (current === 'press' ? 'hover' : current === 'activated' ? 'completed' : 'idle'));
    }
  };

  const begin = () => {
    if (armed) {
      return;
    }

    if (settleRef.current) {
      window.clearTimeout(settleRef.current);
    }

    setPressed(true);
    setPhase('press');
    startRef.current = performance.now();

    const tick = (now: number) => {
      if (!startRef.current) {
        return;
      }

      const elapsed = now - startRef.current;
      const nextProgress = Math.min(elapsed / HOLD_DURATION, 1);
      setProgress(nextProgress);

      if (elapsed >= HOLD_DURATION) {
        setArmed(true);
        setProgress(1);
        setPhase('activated');
        stop(true);
        settleRef.current = window.setTimeout(() => setPhase('completed'), 220);
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  const stageLabel = phase === 'completed' ? 'Completed' : phase === 'activated' ? 'Activated' : armed ? 'Armed' : pressed ? 'Holding' : hovered ? 'Ready' : 'Idle';
  const copy = useMemo(() => {
    if (phase === 'completed') {
      return 'Activation completed. The active SOS flow can now be opened.';
    }
    if (phase === 'activated') {
      return 'Emergency preview armed. The activation path is settling into place.';
    }
    if (phase === 'press') {
      return 'Hold steady. The emergency sequence is building.';
    }
    return 'Press and hold to preview the emergency activation path';
  }, [phase]);

  const ringOffset = RING_LENGTH - RING_LENGTH * Math.max(progress, armed ? 1 : 0);

  return (
    <Card className="relative overflow-hidden border-danger/20 bg-[radial-gradient(circle_at_top,rgba(220,38,38,0.18),rgba(220,38,38,0.08)_34%,rgba(17,24,39,0.04)_62%,rgba(255,255,255,0)_100%)] p-5 shadow-float md:p-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(248,113,113,0.15),transparent_55%)]" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.05), transparent 12%), radial-gradient(circle at 80% 30%, rgba(248,113,113,0.08), transparent 14%), radial-gradient(circle at 50% 85%, rgba(255,255,255,0.035), transparent 16%)' }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="space-y-2">
          <Badge tone="primary" className="w-fit">
            Emergency entry
          </Badge>
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-text md:text-3xl">Main SOS activation</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted">The highest priority interaction in SafeWave. It should feel calm, urgent, tactile, and unmistakably premium.</p>
          </div>
        </div>
        <Badge tone={armed ? 'success' : pressed ? 'danger' : 'neutral'}>{stageLabel}</Badge>
      </div>

      <div className="relative mt-6 space-y-4">
        <div className="relative mx-auto flex w-full max-w-[22rem] items-center justify-center py-2 sm:max-w-[24rem]">
          <motion.div
            className="absolute inset-0 rounded-full bg-danger/10 blur-3xl"
            animate={armed ? { scale: [0.92, 1.05, 0.96], opacity: [0.45, 0.7, 0.5] } : pressed ? { scale: [0.96, 1.02, 0.98], opacity: [0.3, 0.55, 0.35] } : { scale: hovered ? 0.98 : 0.94, opacity: hovered ? 0.36 : 0.24 }}
            transition={{ duration: armed ? 1.4 : 1.9, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.div
            className={cn('absolute inset-[10%] rounded-full border border-danger/20', armed && 'border-success/20')}
            animate={{ scale: armed ? [0.98, 1.02, 0.98] : pressed ? [0.96, 1.01, 0.97] : 1, opacity: armed ? [0.45, 0.9, 0.45] : 0.72 }}
            transition={{ duration: armed ? 1.3 : 1.7, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.div
            className="absolute inset-[16%] rounded-full border border-danger/14"
            animate={{ rotate: armed ? 360 : 0, scale: armed ? [1, 1.03, 1] : pressed ? [0.99, 1.01, 0.995] : 1 }}
            transition={{ duration: armed ? 5 : 0.8, repeat: armed ? Infinity : 0, ease: 'linear' }}
          />

          <motion.div
            className="absolute inset-[23%] rounded-full"
            animate={{
              boxShadow: armed
                ? '0 0 0 1px rgba(248,113,113,0.25), 0 0 40px rgba(248,113,113,0.35)'
                : pressed
                  ? '0 0 0 1px rgba(248,113,113,0.18), 0 0 28px rgba(248,113,113,0.26)'
                  : '0 0 0 1px rgba(248,113,113,0.12), 0 0 18px rgba(248,113,113,0.18)',
            }}
            transition={{ duration: 0.35 }}
          />

          <motion.button
            type="button"
            onPointerEnter={() => {
              setHovered(true);
              if (!armed) {
                setPhase((current) => (current === 'idle' ? 'hover' : current));
              }
            }}
            onPointerLeave={() => {
              setHovered(false);
              stop();
            }}
            onPointerDown={begin}
            onPointerUp={() => stop()}
            onTouchCancel={() => stop()}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.988 }}
            className={cn(
              'group relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-full border border-danger/25 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.18),rgba(248,113,113,0.1)_32%,rgba(220,38,38,0.94)_68%,rgba(127,29,29,0.98)_100%)] text-center text-white shadow-[0_20px_70px_rgba(127,29,29,0.45)] transition-all duration-300 ease-out',
              armed && 'border-success/25 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.16),rgba(74,222,128,0.14)_28%,rgba(22,163,74,0.94)_72%,rgba(20,83,45,0.98)_100%)] shadow-[0_20px_70px_rgba(20,83,45,0.36)]',
              pressed && 'shadow-[0_0_0_1px_rgba(248,113,113,0.22),0_18px_60px_rgba(127,29,29,0.6)]',
            )}
          >
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.26),transparent_28%)] opacity-85"
              animate={{ opacity: armed ? [0.45, 0.9, 0.45] : pressed ? [0.48, 0.7, 0.48] : 0.78 }}
              transition={{ duration: armed ? 1.5 : 1.9, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.span
              aria-hidden="true"
              className="absolute inset-6 rounded-full border border-white/12 bg-white/6 backdrop-blur-md"
              animate={{ scale: armed ? [1, 1.03, 1] : pressed ? [0.98, 1.02, 0.995] : 1 }}
              transition={{ duration: armed ? 1.1 : 0.7, repeat: Infinity, ease: 'easeInOut' }}
            />
            <svg aria-hidden="true" className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="sosRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
                  <stop offset="40%" stopColor="rgba(248,113,113,0.95)" />
                  <stop offset="100%" stopColor="rgba(127,29,29,1)" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" />
              <motion.circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="url(#sosRingGradient)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray={RING_LENGTH}
                strokeDashoffset={ringOffset}
                animate={{ strokeDashoffset: armed ? 0 : ringOffset }}
                transition={{ duration: armed ? 0.22 : 0.08, ease: 'easeOut' }}
              />
            </svg>
            <span className="relative space-y-2 px-6">
              <motion.span className="block text-[10px] font-semibold uppercase tracking-[0.3em] opacity-90 md:text-xs" animate={{ letterSpacing: pressed ? '0.36em' : '0.3em', opacity: armed ? 1 : 0.9 }} transition={{ duration: 0.25 }}>
                {armed ? 'SOS armed' : pressed ? 'Hold steady' : hovered ? 'Press and hold' : 'Hold to activate'}
              </motion.span>
              <motion.span className="block text-3xl font-semibold tracking-tight md:text-4xl" animate={{ scale: pressed ? [1, 1.03, 0.995] : 1, y: armed ? [-1, 0, -1] : 0 }} transition={{ duration: 0.45, repeat: armed ? Infinity : 0, ease: 'easeInOut' }}>
                SOS
              </motion.span>
            </span>
            <motion.span aria-hidden="true" className="absolute inset-0 rounded-full bg-white/10 mix-blend-screen opacity-0" animate={{ opacity: pressed ? 0.15 : 0 }} transition={{ duration: 0.18 }} />
          </motion.button>

          <div className="pointer-events-none absolute inset-0 rounded-full border border-danger/10" />
          <motion.div
            className="pointer-events-none absolute inset-[6%] rounded-full border border-danger/10"
            animate={{ scale: armed ? [0.98, 1.02, 0.985] : pressed ? 1.02 : 1, opacity: armed ? [0.55, 0.9, 0.55] : 0.72 }}
            transition={{ duration: armed ? 1.2 : 0.25, repeat: armed ? Infinity : 0, ease: 'easeInOut' }}
            style={{ transform: `scale(${0.98 + progress * 0.04})` }}
          />
          <motion.div className="pointer-events-none absolute inset-[1.25rem] rounded-full border border-white/10" animate={{ rotate: armed ? -360 : 0, opacity: pressed ? 0.8 : 0.48 }} transition={{ duration: armed ? 7 : 0.7, repeat: armed ? Infinity : 0, ease: 'linear' }} />
          <div className="pointer-events-none absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_70%)]" />
        </div>

        <div className="space-y-3 rounded-[1.5rem] border border-border/70 bg-surface/88 px-4 py-4 shadow-soft backdrop-blur-md sm:px-5">
          <div className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            <span>Hold status</span>
            <motion.span animate={{ scale: pressed ? [1, 1.08, 1] : armed ? [1, 1.03, 1] : 1 }} transition={{ duration: 0.35, repeat: pressed || armed ? Infinity : 0 }}>
              {Math.round(progress * 100)}%
            </motion.span>
          </div>
          <div className="relative h-2.5 overflow-hidden rounded-full bg-elevated">
            <motion.div className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,rgba(248,113,113,0.92),rgba(239,68,68,1),rgba(127,29,29,0.98))] shadow-[0_0_24px_rgba(248,113,113,0.38)]" animate={{ width: `${Math.max(progress * 100, armed ? 100 : 0)}%` }} transition={{ duration: armed ? 0.35 : 0.1, ease: [0.22, 1, 0.36, 1] }} />
            <motion.div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.28),transparent)]" animate={{ x: pressed ? ['-40%', '115%'] : armed ? ['-20%', '120%'] : '-30%' }} transition={{ duration: armed ? 1.2 : 1.8, repeat: Infinity, ease: 'easeInOut' }} />
          </div>
          <p className="text-sm leading-6 text-muted">{copy}</p>
          <div className="flex flex-wrap gap-3">
            <Button
              variant={armed ? 'secondary' : 'danger'}
              className="w-full sm:w-auto"
              onClick={() => {
                setArmed((current) => {
                  const next = !current;
                  setPhase(next ? 'armed' : 'idle');
                  if (!next) {
                    setProgress(0);
                  }
                  return next;
                });
              }}
            >
              {armed ? 'Reset preview' : 'Preview SOS state'}
            </Button>
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <Link to={ROUTES.future.sos}>Open active SOS flow</Link>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
