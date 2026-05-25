import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

type SosPulseCardProps = {
  active: boolean;
  tone?: 'danger' | 'success';
};

export function SosPulseCard({ active, tone = 'danger' }: SosPulseCardProps) {
  return (
    <Card className="relative overflow-hidden space-y-4 border-border/70 bg-surface/82 p-5 md:p-6">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        style={{ backgroundImage: 'radial-gradient(circle at 20% 18%, rgba(248,113,113,0.14), transparent 16%), radial-gradient(circle at 80% 30%, rgba(255,255,255,0.05), transparent 18%)' }}
      />
      <div className="relative space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-text">Live emergency pulse</div>
          <div className="mt-1 text-sm leading-6 text-muted">A restrained heartbeat indicator for the active emergency state.</div>
        </div>
        <Badge tone={tone}>{active ? 'Live' : 'Stable'}</Badge>
      </div>
      <div className="flex items-center gap-3">
        <motion.span
          className="h-3 w-3 rounded-full bg-danger shadow-[0_0_14px_rgba(248,113,113,0.45)]"
          animate={active ? { scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] } : { scale: 1, opacity: 0.65 }}
          transition={{ duration: 1.4, repeat: active ? Infinity : 0, ease: 'easeInOut' }}
        />
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-elevated">
          <motion.div
            className="h-full rounded-full bg-danger"
            animate={active ? { x: ['-20%', '120%'] } : { x: '0%' }}
            transition={{ duration: 1.6, repeat: active ? Infinity : 0, ease: 'easeInOut' }}
            style={{ width: '50%' }}
          />
        </div>
      </div>
      </div>
    </Card>
  );
}
