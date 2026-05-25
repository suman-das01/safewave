import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { APP_NAME, APP_TAGLINE } from '@/constants/app';
import { pageEnter, staggerContainer, staggerItem } from '@/components/animations/motion';
import { ScreenTemplate } from '@/components/layout/ScreenTemplate';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useToast } from '@/components/ui/ToastProvider';
import { LoadingState } from '@/components/ui/LoadingState';
import { Surface } from '@/components/ui/Surface';
import { OnboardingContactFields } from '@/features/onboarding-system/components/OnboardingContactFields';
import { OnboardingPermissionCard } from '@/features/onboarding-system/components/OnboardingPermissionCard';
import { OnboardingProgress } from '@/features/onboarding-system/components/OnboardingProgress';
import { OnboardingSetupCard } from '@/features/onboarding-system/components/OnboardingSetupCard';
import { OnboardingTrustBlock } from '@/features/onboarding-system/components/OnboardingTrustBlock';
import { ONBOARDING_STEPS } from '@/features/onboarding-system/data';
import type { EmergencyContact } from '@/types/onboarding';

const defaultContacts: EmergencyContact[] = [
  { id: 'contact-1', name: '', phone: '', relationship: '' },
  { id: 'contact-2', name: '', phone: '', relationship: '' },
];

export function OnboardingPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [contacts, setContacts] = useState<EmergencyContact[]>(defaultContacts);
  const [safeWord, setSafeWord] = useState('');
  const [locationGranted, setLocationGranted] = useState(false);
  const [notificationsGranted, setNotificationsGranted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const progressLabel = useMemo(() => `${activeIndex + 1} of ${ONBOARDING_STEPS.length}`, [activeIndex]);
  const currentStep = ONBOARDING_STEPS[activeIndex];

  const canAdvance = useMemo(() => {
    switch (currentStep.id) {
      case 'contacts':
        return contacts.some((contact) => contact.name.trim() && contact.phone.trim());
      case 'safe-word':
        return safeWord.trim().length >= 3;
      case 'location-permission':
        return locationGranted;
      case 'notification-permission':
        return notificationsGranted;
      default:
        return true;
    }
  }, [contacts, currentStep.id, locationGranted, notificationsGranted, safeWord]);

  const goNext = () => {
    if (!canAdvance) {
      return;
    }

    if (activeIndex === ONBOARDING_STEPS.length - 1) {
      setFinished(true);
      toast.pushToast({
        title: 'Onboarding saved',
        description: 'SafeWave setup is ready for the next build phase.',
        tone: 'success',
      });
      return;
    }

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setActiveIndex((current) => Math.min(current + 1, ONBOARDING_STEPS.length - 1));
    }, 140);
  };

  const goBack = () => {
    setActiveIndex((current) => Math.max(current - 1, 0));
  };

  const markLocationGranted = () => {
    setLocationGranted(true);
    toast.pushToast({
      title: 'Location permission prepared',
      description: 'The setup flow can continue with route protection enabled.',
        tone: 'neutral',
    });
  };

  const markNotificationsGranted = () => {
    setNotificationsGranted(true);
    toast.pushToast({
      title: 'Notification permission prepared',
      description: 'Trusted alerts can now be delivered when the backend is connected.',
        tone: 'neutral',
    });
  };

  if (finished) {
    return (
      <motion.section className="flex flex-1 items-center justify-center" variants={staggerContainer} initial="hidden" animate="show">
        <motion.div className="w-full max-w-4xl" variants={staggerItem}>
          <ScreenTemplate
            eyebrow="Onboarding complete"
            title="SafeWave is ready to protect"
            description="The trust setup is complete. The app can now be expanded into emergency, guardian, and recovery systems."
            actions={<Badge tone="success">Protected</Badge>}
          >
            <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
              <Card className="space-y-4 p-5 md:p-6">
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-text">What was configured</div>
                  <p className="text-sm leading-6 text-muted">Trusted contacts, a safe word, permission explanations, and journey protection context.</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    'Emergency contacts',
                    'Safe-word setup',
                    'Location trust flow',
                    'Notification trust flow',
                  ].map((item) => (
                    <Surface key={item} className="px-4 py-3 text-sm font-medium text-text">
                      {item}
                    </Surface>
                  ))}
                </div>
              </Card>
              <OnboardingTrustBlock
                title="Ready for the next build phase"
                description="No emergency logic has been built yet. This is the secure trust foundation only."
                points={['Premium mobile shell', 'Reusable onboarding system', 'Calm visual language', 'Safe-area aware layout']}
                tone="primary"
              />
            </div>
          </ScreenTemplate>
        </motion.div>
      </motion.section>
    );
  }

  const renderStep = () => {
    switch (currentStep.id) {
      case 'welcome':
        return (
          <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            <Card className="space-y-5 p-6 md:p-8">
              <Badge tone="primary" className="w-fit">Trusted safety setup</Badge>
              <div className="space-y-3">
                <h1 className="font-display text-3xl font-semibold tracking-tight text-text md:text-5xl">{APP_NAME}</h1>
                <p className="max-w-xl text-sm leading-6 text-muted md:text-base">{APP_TAGLINE}</p>
              </div>
              <p className="max-w-xl text-sm leading-6 text-muted">
                SafeWave starts with a calm setup that helps the user feel protected before any emergency feature ever appears.
              </p>
            </Card>
            <OnboardingTrustBlock
              title="Why this feels safe"
              description="The setup keeps the language calm, practical, and honest so it feels like real protection, not a demo."
              points={['No noisy visuals', 'No fake futuristic styling', 'Mobile-first one-handed use', 'Clear, human copy']}
              tone="primary"
            />
          </div>
        );
      case 'intro-safety':
        return (
          <OnboardingSetupCard title="A quiet layer of protection" description="This screen explains the safety promise in a way that reduces pressure and builds trust." status="Step 2 of 9">
            <div className="grid gap-3 md:grid-cols-2">
              <Surface className="space-y-2 p-4">
                <div className="text-sm font-semibold text-text">What SafeWave does</div>
                <p className="text-sm leading-6 text-muted">Helps the user reach trusted people, share location in an emergency, and document what happened.</p>
              </Surface>
              <Surface className="space-y-2 p-4">
                <div className="text-sm font-semibold text-text">What it does not do yet</div>
                <p className="text-sm leading-6 text-muted">No emergency action is triggered here. This is only the reassurance and setup layer.</p>
              </Surface>
            </div>
          </OnboardingSetupCard>
        );
      case 'permission-explainer':
        return (
          <OnboardingSetupCard title="Permissions explained first" description="Before asking for access, SafeWave explains why each permission matters in an emergency." status="Step 3 of 9">
            <div className="grid gap-3 lg:grid-cols-3">
              {[
                { title: 'Location', text: 'Needed for live sharing and route support.' },
                { title: 'Notifications', text: 'Needed for emergency alerts and confirmations.' },
                { title: 'Audio', text: 'Needed later for evidence capture and guided support.' },
              ].map((item) => (
                <Surface key={item.title} className="space-y-2 p-4">
                  <div className="text-sm font-semibold text-text">{item.title}</div>
                  <p className="text-sm leading-6 text-muted">{item.text}</p>
                </Surface>
              ))}
            </div>
          </OnboardingSetupCard>
        );
      case 'contacts':
        return (
          <OnboardingSetupCard title="Emergency contacts" description="Choose people who should receive safety updates when the app is eventually activated." status="Step 4 of 9">
            <OnboardingContactFields contacts={contacts} onChange={setContacts} />
            <OnboardingTrustBlock
              title="Trusted contact rule"
              description="Only contacts the user chooses are included. There is no default broadcast."
              points={['User controlled', 'Privacy conscious', 'Real-world emergency sharing', 'No hidden auto sharing']}
              tone="neutral"
            />
          </OnboardingSetupCard>
        );
      case 'safe-word':
        return (
          <OnboardingSetupCard title="Safe-word setup" description="A discreet phrase can be used when the user cannot speak openly." status="Step 5 of 9">
            <div className="space-y-3">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-text">Safe word</label>
                <Card className="p-4">
                  <input
                    value={safeWord}
                    onChange={(event) => setSafeWord(event.target.value)}
                    placeholder="e.g. Blue hour"
                    className="w-full bg-transparent text-sm text-text outline-none placeholder:text-muted"
                  />
                </Card>
              </div>
              <OnboardingTrustBlock
                title="How it works"
                description="If someone cannot openly ask for help, the app can use the safe word as a discreet signal later on."
                points={['Quiet signal', 'User defined', 'No pressure', 'Future emergency trigger']}
                tone="primary"
              />
            </div>
          </OnboardingSetupCard>
        );
      case 'location-permission':
        return (
          <OnboardingPermissionCard
            title="Allow location access"
            description="Location helps SafeWave share a live route, detect deviations later, and keep guardians informed during a crisis."
            status={locationGranted ? 'Granted' : 'Needed'}
            actionLabel={locationGranted ? 'Permission saved' : 'Allow location'}
            onAction={markLocationGranted}
            tone={locationGranted ? 'primary' : 'neutral'}
            icon="◎"
          />
        );
      case 'notification-permission':
        return (
          <OnboardingPermissionCard
            title="Allow notifications"
            description="Notifications are the delivery layer for emergency confirmations, trusted contact alerts, and state changes."
            status={notificationsGranted ? 'Granted' : 'Needed'}
            actionLabel={notificationsGranted ? 'Permission saved' : 'Allow notifications'}
            onAction={markNotificationsGranted}
            tone={notificationsGranted ? 'primary' : 'neutral'}
            icon="↗"
          />
        );
      case 'journey-protection':
        return (
          <OnboardingSetupCard title="Journey protection" description="The user sees how SafeWave will later protect daily travel without overwhelming them here." status="Step 8 of 9">
            <div className="grid gap-3 lg:grid-cols-3">
              {[
                'Route watch for unexpected deviation',
                'Check-ins when a journey runs long',
                'Calm escalation if a trusted contact is needed',
              ].map((item) => (
                <Surface key={item} className="space-y-2 p-4">
                  <div className="text-sm font-semibold text-text">{item}</div>
                  <p className="text-sm leading-6 text-muted">Designed to stay subtle unless safety becomes a concern.</p>
                </Surface>
              ))}
            </div>
          </OnboardingSetupCard>
        );
      case 'complete':
        return (
          <OnboardingSetupCard title="Finish the trust setup" description="Everything needed for the first launch experience is in place." status="Step 9 of 9">
            <div className="grid gap-3 md:grid-cols-2">
              <Card className="space-y-2 p-4">
                <div className="text-sm font-semibold text-text">Review ready</div>
                <p className="text-sm leading-6 text-muted">Contacts, permissions, and safe-word context are ready for the next feature build phase.</p>
              </Card>
              <Card className="space-y-2 p-4">
                <div className="text-sm font-semibold text-text">What happens next</div>
                <p className="text-sm leading-6 text-muted">The app can now move into SOS, guardian, map, AI, and reporting systems later.</p>
              </Card>
            </div>
          </OnboardingSetupCard>
        );
      default:
        return <LoadingState label="Preparing onboarding" />;
    }
  };

  return (
    <motion.section className="flex flex-1 flex-col gap-6" variants={staggerContainer} initial="hidden" animate="show">
      <ScreenTemplate
        eyebrow="Trust setup"
        title="Onboarding"
        description="A calm first-run experience that helps SafeWave feel protective from the first screen."
        actions={<Badge tone="primary">{progressLabel}</Badge>}
      >
        <OnboardingProgress steps={ONBOARDING_STEPS} activeIndex={activeIndex} />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.id}
            variants={pageEnter}
            initial="hidden"
            animate="show"
            exit="hidden"
            transition={{ duration: 0.18 }}
            className="space-y-6"
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>

        <SectionContainer title="Flow controls" description="Navigation stays simple and reassuring, with clear actions and no clutter.">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-muted">
              {currentStep.description}
              {!canAdvance ? ' Complete the setup card to continue.' : ''}
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={goBack} disabled={activeIndex === 0 || loading}>
                Back
              </Button>
              <Button onClick={goNext} disabled={loading || !canAdvance}>
                {loading ? 'Saving…' : activeIndex === ONBOARDING_STEPS.length - 1 ? 'Complete setup' : 'Continue'}
              </Button>
            </div>
          </div>
        </SectionContainer>
      </ScreenTemplate>
    </motion.section>
  );
}
