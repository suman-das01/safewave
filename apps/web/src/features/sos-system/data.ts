import type { SosTimelineItem } from '@/types/sos';

export const SOS_PHASES = [
  { id: 'countdown', title: 'Countdown', description: 'Hold-to-activate emergency entry' },
  { id: 'activation-transition', title: 'Transition', description: 'Escalation begins calmly' },
  { id: 'active', title: 'Active', description: 'Emergency state is live' },
  { id: 'guardian-notifying', title: 'Guardians', description: 'Trusted contacts are being alerted' },
  { id: 'timeline', title: 'Timeline', description: 'Session events are being recorded' },
  { id: 'ai-guidance', title: 'Guidance', description: 'Calm support placeholder' },
  { id: 'evidence-recording', title: 'Evidence', description: 'Recording state is visible' },
  { id: 'pulse', title: 'Pulse', description: 'Live emergency pulse state' },
  { id: 'resolved', title: 'Resolved', description: 'All-clear safe resolution' },
  { id: 'recovery-transition', title: 'Recovery', description: 'Transition into calm mode' },
] as const;

export const SOS_TIMELINE_ITEMS: SosTimelineItem[] = [
  { label: 'SOS armed', detail: 'The emergency path is now active.', state: 'complete' },
  { label: 'Guardian alerts prepared', detail: 'Trusted contacts are queued for delivery.', state: 'current' },
  { label: 'Evidence session open', detail: 'Audio and notes are ready to be captured.', state: 'pending' },
  { label: 'Recovery handoff', detail: 'Calm closure will follow once safe.', state: 'pending' },
];
