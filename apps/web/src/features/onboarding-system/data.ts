import type { OnboardingStep } from '@/types/onboarding';

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 'welcome',
    title: 'Welcome',
    description: 'A calm first impression that sets the tone for SafeWave.',
  },
  {
    id: 'intro-safety',
    title: 'Safety first',
    description: 'Explain how the app protects the user without creating pressure.',
  },
  {
    id: 'permission-explainer',
    title: 'Permissions',
    description: 'Explain why location and notifications matter before requesting them.',
  },
  {
    id: 'contacts',
    title: 'Contacts',
    description: 'Capture trusted contacts for emergency sharing.',
  },
  {
    id: 'safe-word',
    title: 'Safe word',
    description: 'Set a phrase that signals danger discreetly.',
  },
  {
    id: 'location-permission',
    title: 'Location',
    description: 'Ask for location access with a real-world explanation.',
  },
  {
    id: 'notification-permission',
    title: 'Notifications',
    description: 'Explain why alert delivery needs permission.',
  },
  {
    id: 'journey-protection',
    title: 'Journey protection',
    description: 'Show the user how route safety support works.',
  },
  {
    id: 'complete',
    title: 'Complete',
    description: 'Close onboarding with a clear, protective outcome.',
  },
];
