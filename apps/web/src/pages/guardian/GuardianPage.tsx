import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/Badge';
import { ScreenTemplate } from '@/components/layout/ScreenTemplate';
import { pageEnter, staggerContainer } from '@/components/animations/motion';
import { GuardianLiveWatchShell } from '@/features/guardian-system';

export function GuardianPage() {
  return (
    <motion.section className="flex flex-1 flex-col gap-6" variants={staggerContainer} initial="hidden" animate="show">
      <ScreenTemplate
        eyebrow="Trusted contacts"
        title="Guardian live watch"
        description="A calm trusted-contact view designed to stay informative and readable in real situations."
        actions={<Badge tone="primary">Live watch</Badge>}
      >
        <motion.div variants={pageEnter}>
          <GuardianLiveWatchShell />
        </motion.div>
      </ScreenTemplate>
    </motion.section>
  );
}
