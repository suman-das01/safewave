import type { SafetyPreferenceItem } from '@/types/settings';

export const SETTINGS_FLOW_STEPS = [
  { id: 'profile', title: 'Personal safety profile', detail: 'A private summary of how the app should protect the user.' },
  { id: 'guardians', title: 'Trusted guardian management', detail: 'Calm control over who can help during difficult moments.' },
  { id: 'contacts', title: 'Emergency contact preferences', detail: 'How emergency sharing should be handled.' },
  { id: 'sos', title: 'SOS sensitivity', detail: 'How quickly the emergency flow should respond.' },
  { id: 'pin', title: 'Safe PIN / safe-word', detail: 'Private access cues that stay emotionally safe.' },
  { id: 'privacy', title: 'Privacy assurance controls', detail: 'Small controls that keep the app private by default.' },
  { id: 'notifications', title: 'Quiet notification settings', detail: 'Subtle alerts that never feel noisy.' },
  { id: 'journey', title: 'Journey monitoring', detail: 'Protected travel preferences with calm oversight.' },
  { id: 'fake-call', title: 'Fake-call customization', detail: 'A discreet escape setup with realistic defaults.' },
  { id: 'evidence', title: 'Evidence privacy', detail: 'How incident records should be kept secure.' },
  { id: 'protection', title: 'App protection state', detail: 'How the app should protect itself on the device.' },
  { id: 'accessibility', title: 'Emergency accessibility', detail: 'Fast, reachable controls during stress.' },
  { id: 'reassurance', title: 'Calm security reassurance', detail: 'Plain-language confidence instead of warnings.' },
  { id: 'account', title: 'Account safety overview', detail: 'A stable summary of the security posture.' },
  { id: 'return-home', title: 'Return home', detail: 'Back to the main SafeWave safety surface.' },
] as const;

export const PERSONAL_SAFETY_POINTS: SafetyPreferenceItem[] = [
  { label: 'Mode', detail: 'Protective and calm', tone: 'primary' },
  { label: 'Default posture', detail: 'Private first', tone: 'success' },
  { label: 'Tone', detail: 'Emotionally steady', tone: 'neutral' },
];

export const CONTACT_PREFS = [
  { label: 'Primary guardian', detail: 'Maya receives the first quiet alert.' },
  { label: 'Secondary guardian', detail: 'Omar is used if escalation is needed.' },
  { label: 'Backup contact', detail: 'Sana remains on standby for support.' },
];

export const TRUST_CONTROL_POINTS = [
  'Only trusted people can be configured here.',
  'Sensitive choices stay explained in plain language.',
  'No settings depend on live backend services.',
  'The page avoids the feel of a generic admin panel.',
];

export const SECURITY_REASSURANCE_POINTS = [
  'Privacy settings are visible before any sharing logic.',
  'The design keeps emergency functions accessible but calm.',
  'The app stays understandable under pressure.',
  'No hidden automation changes user trust silently.',
];
