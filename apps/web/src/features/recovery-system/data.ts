import type { RecoveryTimelineItem } from '@/types/recovery';

export const RECOVERY_STATES = [
  { id: 'landing', title: 'Recovery landing', description: 'A calm aftercare entry point' },
  { id: 'safe-now', title: 'Safe now', description: 'Confirmation that the user is safe' },
  { id: 'summary', title: 'Resolution summary', description: 'Emergency closure overview' },
  { id: 'reassurance', title: 'Reassurance', description: 'Guardian comfort and clarity' },
  { id: 'stabilization', title: 'Stabilization', description: 'Grounding without therapy framing' },
  { id: 'breathing', title: 'Breathing', description: 'Quiet support UI' },
  { id: 'evidence', title: 'Evidence', description: 'Secured confirmation' },
  { id: 'notes', title: 'Notes', description: 'Post-incident notes area' },
  { id: 'recommendations', title: 'Recommendations', description: 'Practical next steps' },
  { id: 'return-home', title: 'Return home', description: 'Transition back to the app' },
  { id: 'support', title: 'Support', description: 'Post-incident support cards' },
  { id: 'timeline', title: 'Timeline', description: 'Recovery timeline summary' },
] as const;

export const RECOVERY_TIMELINE: RecoveryTimelineItem[] = [
  { label: 'SOS resolved', detail: 'The emergency flow closed safely.', state: 'complete' },
  { label: 'Evidence secured', detail: 'Encrypted backup was prepared.', state: 'complete' },
  { label: 'Guardian reassured', detail: 'Trusted contacts were updated calmly.', state: 'current' },
  { label: 'Recovery handoff', detail: 'The app is easing back into the home view.', state: 'pending' },
];
