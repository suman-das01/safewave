import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

export function RecoveryBreathingCard() {
  return (
    <Card className="space-y-4 p-5 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-base font-semibold text-text">Breathing and support UI</div>
          <p className="mt-1 text-sm leading-6 text-muted">A restrained cooldown animation that stays calm and not overly therapeutic.</p>
        </div>
        <Badge tone="neutral">Cooldown</Badge>
      </div>
      <div className="flex items-center justify-center py-4">
        <motion.div
          className="flex h-44 w-44 items-center justify-center rounded-full border border-primary/15 bg-primary/8"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.div
            className="h-28 w-28 rounded-full border border-border bg-surface"
            animate={{ scale: [1, 0.96, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
      <div className="rounded-2xl border border-border bg-surface px-4 py-3 text-sm leading-6 text-muted">
        Take a short pause. SafeWave is keeping the recovery flow quiet and steady.
      </div>
    </Card>
  );
}
