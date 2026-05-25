import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { ScreenTemplate } from '@/components/layout/ScreenTemplate';
import { pageEnter, staggerContainer } from '@/components/animations/motion';
import { HomeDashboard } from '@/features/home-system/components/HomeDashboard';

export function HomePage() {
  return (
    <motion.section className="flex flex-1 flex-col gap-6" variants={staggerContainer} initial="hidden" animate="show">
      <ScreenTemplate
        eyebrow="Primary safety surface"
        title="Home"
        description="The main SafeWave dashboard and SOS entry experience."
        actions={<Badge tone="danger">SOS ready</Badge>}
      >
        <motion.div variants={pageEnter}>
          <HomeDashboard />
        </motion.div>
      </ScreenTemplate>
    </motion.section>
  );
}
