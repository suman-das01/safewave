import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { ScreenTemplate } from '@/components/layout/ScreenTemplate';
import { pageEnter, staggerContainer } from '@/components/animations/motion';
import { SOSFlowShell } from '@/features/sos-system';

export function SOSPage() {
  return (
    <motion.section className="flex flex-1 flex-col gap-6" variants={staggerContainer} initial="hidden" animate="show">
      <ScreenTemplate
        eyebrow="Emergency response"
        title="SOS"
        description="A serious, believable active emergency flow that stays calm and readable under pressure."
        actions={<Badge tone="danger">Active state</Badge>}
      >
        <motion.div variants={pageEnter}>
          <SOSFlowShell />
        </motion.div>
      </ScreenTemplate>
    </motion.section>
  );
}
