import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AppBrand } from '@/components/shared/AppBrand';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Surface } from '@/components/ui/Surface';
import { pageEnter, staggerContainer, staggerItem } from '@/components/animations/motion';
import { LANDING_ECOSYSTEM, LANDING_FEATURES, LANDING_PHILOSOPHY, LANDING_TONES, LANDING_TRUST_POINTS } from '../data';

export function LandingPageShell() {
  return (
    <motion.div className="mx-auto flex w-full max-w-[var(--content-max-width)] flex-1 flex-col gap-20 px-4 py-6 md:px-6 md:py-10" variants={staggerContainer} initial="hidden" animate="show">
      <HeroSection />
      <PositioningSection />
      <StorySection />
      <FeatureShowcaseSection />
      <TrustSection />
      <PhilosophySection />
      <MotionSection />
      <EcosystemSection />
      <PlaceholderTestimonials />
      <FutureVisionSection />
      <LaunchCtaSection />
      <FooterSection />
    </motion.div>
  );
}

function HeroSection() {
  return (
    <motion.section variants={pageEnter} className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <AppBrand />
          <Badge tone="success">Private safety system</Badge>
        </div>
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Emotionally intelligent protection</p>
          <h1 className="max-w-3xl font-display text-4xl font-semibold tracking-tight text-text md:text-6xl">
            SafeWave helps people feel safer without making safety feel loud.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted md:text-lg">
            A calm, premium safety companion for SOS, trusted contacts, protected travel, discreet escape, private incident records,
            and recovery after difficult moments.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/onboarding">Launch SafeWave</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link to="/home">See the product</Link>
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {LANDING_TONES.map((tone) => (
            <Badge key={tone} tone="neutral">
              {tone}
            </Badge>
          ))}
        </div>
      </div>

      <Card className="overflow-hidden border-border/70 shadow-float">
        <div className="space-y-5 p-6 md:p-8">
          <div className="grid gap-3 sm:grid-cols-2">
            <Surface className="space-y-2 px-4 py-4">
              <div className="text-xs uppercase tracking-[0.2em] text-muted">First impression</div>
              <div className="text-lg font-semibold text-text">Quiet, premium, human</div>
              <p className="text-sm leading-6 text-muted">The product speaks with restraint and confidence.</p>
            </Surface>
            <Surface className="space-y-2 px-4 py-4">
              <div className="text-xs uppercase tracking-[0.2em] text-muted">Promise</div>
              <div className="text-lg font-semibold text-text">Safety without spectacle</div>
              <p className="text-sm leading-6 text-muted">Emergency tooling stays practical and emotionally safe.</p>
            </Surface>
          </div>
          <div className="rounded-[2rem] border border-border bg-[radial-gradient(circle_at_top_left,rgba(15,118,110,0.08),transparent_48%),linear-gradient(180deg,rgba(255,255,255,0.6),rgba(255,255,255,0.2))] p-5">
            <div className="grid gap-3 sm:grid-cols-3">
              {['SOS ready', 'Trusted contacts', 'Private records'].map((item) => (
                <Surface key={item} className="px-4 py-3 text-center">
                  <div className="text-sm font-semibold text-text">{item}</div>
                </Surface>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </motion.section>
  );
}

function PositioningSection() {
  return (
    <motion.section variants={pageEnter} className="grid gap-4 lg:grid-cols-3">
      <Card className="space-y-3 p-6 lg:col-span-2">
        <div className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Emotional product positioning</div>
        <h2 className="text-2xl font-semibold tracking-tight text-text md:text-3xl">Built to lower stress, not raise attention.</h2>
        <p className="max-w-2xl text-sm leading-6 text-muted md:text-base">
          SafeWave is designed to feel protective and steady. It avoids the tone of surveillance, the noise of logistics, and the hype of generic startup marketing.
        </p>
      </Card>
      <Card className="space-y-4 p-6">
        <div className="text-sm font-semibold text-text">What it feels like</div>
        <div className="grid gap-2">
          {['Calm', 'Private', 'Premium', 'Trustworthy'].map((item) => (
            <Surface key={item} className="px-4 py-3 text-sm font-medium text-text">
              {item}
            </Surface>
          ))}
        </div>
      </Card>
    </motion.section>
  );
}

function StorySection() {
  return (
    <motion.section variants={pageEnter} className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
      <Card className="space-y-4 p-6 md:p-8">
        <div className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Why SafeWave exists</div>
        <h2 className="text-2xl font-semibold tracking-tight text-text md:text-3xl">The product begins with the feeling of needing help without wanting attention.</h2>
        <p className="text-sm leading-6 text-muted md:text-base">
          SafeWave is for moments when the right response is calm, discreet, and immediate. The experience is built around protecting a person’s sense of control, privacy, and dignity.
        </p>
      </Card>
      <div className="grid gap-3 md:grid-cols-2">
        {LANDING_TRUST_POINTS.map((point) => (
          <Surface key={point} className="space-y-2 px-5 py-4">
            <div className="text-sm font-semibold text-text">Trust principle</div>
            <p className="text-sm leading-6 text-muted">{point}</p>
          </Surface>
        ))}
      </div>
    </motion.section>
  );
}

function FeatureShowcaseSection() {
  return (
    <motion.section variants={pageEnter} className="space-y-4">
      <SectionHeader title="Core feature showcase" description="A calm overview of the product surfaces that matter most." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {LANDING_FEATURES.map((feature) => (
          <Card key={feature.title} className="space-y-3 p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-base font-semibold text-text">{feature.title}</div>
                <p className="mt-1 text-sm leading-6 text-muted">{feature.detail}</p>
              </div>
              <Badge tone="neutral">SafeWave</Badge>
            </div>
            <Button variant="secondary" asChild className="w-fit">
              <Link to={feature.href}>Open</Link>
            </Button>
          </Card>
        ))}
      </div>
    </motion.section>
  );
}

function TrustSection() {
  return (
    <motion.section variants={pageEnter} className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
      <Card className="space-y-4 p-6 md:p-8">
        <SectionHeader title="Trust + privacy" description="Privacy is not an add-on here. It is the posture of the whole product." />
        <div className="grid gap-3 sm:grid-cols-2">
          {['Private by default', 'No fake security theatrics', 'User-controlled contacts', 'Calm language everywhere'].map((item) => (
            <Surface key={item} className="px-4 py-3 text-sm font-medium text-text">
              {item}
            </Surface>
          ))}
        </div>
      </Card>
      <Card className="space-y-4 p-6 md:p-8">
        <div className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Safety philosophy</div>
        <div className="space-y-3">
          {LANDING_PHILOSOPHY.map((point) => (
            <Surface key={point} className="px-4 py-3 text-sm leading-6 text-muted">
              {point}
            </Surface>
          ))}
        </div>
      </Card>
    </motion.section>
  );
}

function PhilosophySection() {
  return null;
}

function MotionSection() {
  return (
    <motion.section variants={pageEnter} className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
      <Card className="space-y-4 p-6 md:p-8">
        <SectionHeader title="Calm motion showcase" description="Motion is used sparingly to reinforce stability, not to entertain." />
        <div className="grid gap-3">
          {['Soft section reveals', 'Gentle hierarchy changes', 'Quiet card transitions'].map((item) => (
            <Surface key={item} className="px-4 py-3 text-sm font-medium text-text">
              {item}
            </Surface>
          ))}
        </div>
      </Card>
      <Card className="space-y-4 p-6 md:p-8">
        <div className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Product ecosystem overview</div>
        <div className="grid gap-3 sm:grid-cols-2">
          {LANDING_ECOSYSTEM.map((item) => (
            <Surface key={item.title} className="space-y-1 px-4 py-3">
              <div className="text-sm font-semibold text-text">{item.title}</div>
              <div className="text-sm text-muted">{item.detail}</div>
            </Surface>
          ))}
        </div>
      </Card>
    </motion.section>
  );
}

function EcosystemSection() {
  return null;
}

function PlaceholderTestimonials() {
  return (
    <motion.section variants={pageEnter} className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
      <Card className="space-y-4 p-6 md:p-8">
        <SectionHeader title="Testimonials placeholder" description="Real testimonials are intentionally not shown yet." />
        <div className="grid gap-3">
          {['Placeholder quote area', 'Future proof point', 'Community trust story'].map((item) => (
            <Surface key={item} className="px-4 py-3 text-sm text-muted">
              {item}
            </Surface>
          ))}
        </div>
      </Card>
      <Card className="space-y-4 p-6 md:p-8">
        <div className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Future vision</div>
        <p className="text-sm leading-6 text-muted md:text-base">
          SafeWave can grow into a broader safety ecosystem while keeping the same emotional center: calm protection, privacy, and trusted support.
        </p>
        <Surface className="px-4 py-4 text-sm leading-6 text-muted">
          Future experiences may deepen support around family, mobility, and incident recovery without changing the product’s quiet tone.
        </Surface>
      </Card>
    </motion.section>
  );
}

function FutureVisionSection() {
  return null;
}

function LaunchCtaSection() {
  return (
    <motion.section variants={pageEnter} className="space-y-4">
      <Card className="space-y-5 p-6 md:p-8">
        <SectionHeader title="Download / launch" description="Start with the onboarding flow or move straight into the product surface." />
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/onboarding">Start SafeWave</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link to="/home">Open the app</Link>
          </Button>
        </div>
      </Card>
    </motion.section>
  );
}

function FooterSection() {
  return (
    <motion.footer variants={pageEnter} className="pb-6">
      <div className="flex flex-col gap-4 border-t border-border/70 pt-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <AppBrand />
          <p className="max-w-2xl text-sm leading-6 text-muted">
            SafeWave is built to be private, calm, and trustworthy. It is a safety product first, not a platform for attention.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge tone="neutral">Trust language</Badge>
          <Badge tone="neutral">Privacy first</Badge>
          <Badge tone="neutral">Human-centered safety</Badge>
        </div>
      </div>
    </motion.footer>
  );
}

function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="space-y-2">
      <h2 className="text-2xl font-semibold tracking-tight text-text md:text-3xl">{title}</h2>
      <p className="max-w-2xl text-sm leading-6 text-muted md:text-base">{description}</p>
    </div>
  );
}
