import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { ScreenTemplate } from '@/components/layout/ScreenTemplate';
import { pageEnter, staggerContainer } from '@/components/animations/motion';
import { RecoveryFlowShell } from '@/features/recovery-system';

export function RecoveryPage() {
  return (
    <motion.section className="flex flex-1 flex-col gap-6" variants={staggerContainer} initial="hidden" animate="show">
      <ScreenTemplate
        eyebrow="Post-incident recovery"
        title="Recovery"
        description="A softer, calmer experience for after SOS resolution."
        actions={<Badge tone="success">Cooldown</Badge>}
      >
        <motion.div variants={pageEnter}>
          <RecoveryFlowShell />
        </motion.div>
      </ScreenTemplate>
    </motion.section>
  );
}
