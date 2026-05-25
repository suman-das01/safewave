import { motion } from 'framer-motion';
import { Alert } from '@/components/ui/Alert';
import { Badge } from '@/components/ui/Badge';
import { APP_NAME, APP_TAGLINE } from '@/constants/app';
import { ScreenTemplate } from '@/components/layout/ScreenTemplate';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { pageEnter, staggerContainer, staggerItem } from '@/components/animations/motion';
import { Card } from '@/components/ui/Card';
import { Surface } from '@/components/ui/Surface';

export function BootstrapPage() {
  return (
    <motion.section
      className="flex flex-1 flex-col gap-6"
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      <ScreenTemplate
        eyebrow="Visual system"
        title={APP_NAME}
        description={APP_TAGLINE}
        actions={<Badge tone="primary">Foundation ready</Badge>}
      >
        <motion.div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]" variants={staggerItem}>
          <Card className="overflow-hidden border-border/70 shadow-float">
            <div className="space-y-6 p-6 md:p-8">
              <motion.p className="max-w-xl text-sm leading-6 text-muted md:text-base" variants={pageEnter}>
                SafeWave now has a complete shell foundation: premium mobile framing, bottom navigation, top status
                navigation, typography hierarchy, tokenized surfaces, motion standards, loading and empty states,
                toast support, and safe-area mobile behavior. Feature screens will sit on top of this layer.
              </motion.p>

              <motion.div className="flex flex-wrap gap-2" variants={pageEnter}>
                <Badge tone="neutral">Mobile-first</Badge>
                <Badge tone="primary">Calm UI</Badge>
                <Badge tone="success">Reusable primitives</Badge>
                <Badge tone="warning">Safe-area aware</Badge>
              </motion.div>
            </div>
          </Card>

          <Surface className="space-y-4 p-6 md:p-8">
            <div className="space-y-2 text-center">
              <div className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">System state</div>
              <div className="text-3xl font-semibold text-text">Stable</div>
              <div className="text-sm text-muted">Ready for feature modules</div>
            </div>
            <Alert
              tone="neutral"
              title="Foundation only"
              description="No SOS, guardian, maps, AI, fake-call, or reports screens are built yet."
            />
          </Surface>
        </motion.div>

        <SectionContainer
          title="Shell guarantees"
          description="A small, consistent set of primitives keeps future screens visually aligned."
        >
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {[
              'Consistent mobile shell',
              'Pinned top status navigation',
              'Bottom nav for one-handed use',
              'Design tokens for calm surfaces',
              'Motion standards with reduced-motion support',
              'Loading, empty, toast, and error states',
            ].map((item) => (
              <Card key={item} className="px-4 py-3">
                <div className="text-sm font-medium text-text">{item}</div>
              </Card>
            ))}
          </div>
        </SectionContainer>
      </ScreenTemplate>
    </motion.section>
  );
}