import type { FakeDestinationShortcut } from '@/types/fakeCall';

export const FAKE_CALL_CONVERSATION_PROMPTS = [
  'Sorry, I need to take this.',
  'I’ll call you back shortly.',
  'I’m on my way home now.',
  'Can you stay on the line for a moment?',
];

export const FAKE_DESTINATIONS: FakeDestinationShortcut[] = [
  { label: 'Home', detail: 'Return to the safest familiar place', tone: 'success' },
  { label: 'Trusted contact', detail: 'Move toward a known person', tone: 'primary' },
  { label: 'Public space', detail: 'Head to a calmer public area', tone: 'neutral' },
];

export const QUICK_ESCAPE_SHORTCUTS = [
  { label: 'Open SOS', detail: 'Switch to emergency flow', href: '/sos' },
  { label: 'Guardian watch', detail: 'Trusted contact support', href: '/guardian' },
  { label: 'Recovery', detail: 'Cooldown after incident', href: '/recovery' },
];
