import type { JourneyTimelineItem, TrustedJourneyContact } from '@/types/journey';

export const JOURNEY_FLOW_STEPS = [
  { id: 'setup', title: 'Journey setup', detail: 'A calm start point for a protected trip.' },
  { id: 'destination', title: 'Destination confirmation', detail: 'Confirm where the user is heading.' },
  { id: 'guardian', title: 'Trusted guardian selection', detail: 'Choose who should quietly watch the journey.' },
  { id: 'start', title: 'Journey start', detail: 'The travel state begins without noise.' },
  { id: 'progress', title: 'Live progress', detail: 'A restrained progress view shows the journey moving.' },
  { id: 'eta', title: 'Safe ETA', detail: 'Arrival timing is kept simple and readable.' },
  { id: 'warning', title: 'Delayed arrival', detail: 'A gentle warning appears if timing shifts.' },
  { id: 'tracking', title: 'Guardian preview', detail: 'Trusted contacts see only a quiet preview.' },
  { id: 'check-in', title: 'Manual safe check-in', detail: 'The user can confirm they are safe.' },
  { id: 'unsafe-route', title: 'Unsafe route warning', detail: 'A placeholder for route concern states.' },
  { id: 'arrival', title: 'Arrival confirmation', detail: 'The destination is reached safely.' },
  { id: 'completed', title: 'Journey completed', detail: 'Recovery-friendly closure appears next.' },
  { id: 'monitoring', title: 'Quiet monitoring', detail: 'Soft indicators stay available during travel.' },
  { id: 'timeline', title: 'Journey timeline', detail: 'The trip is summarized as a clear sequence.' },
  { id: 'return-home', title: 'Return home', detail: 'The flow returns to the main SafeWave screen.' },
] as const;

export const JOURNEY_TIMELINE: JourneyTimelineItem[] = [
  { label: 'Journey prepared', detail: 'Destination and guardian were confirmed quietly.', time: '09:10', state: 'complete' },
  { label: 'Trip active', detail: 'The current journey is being tracked in a restrained way.', time: '09:22', state: 'current' },
  { label: 'ETA monitored', detail: 'Arrival timing remains readable and calm.', time: '09:34', state: 'pending' },
  { label: 'Safe arrival', detail: 'The flow will resolve into recovery once the user arrives.', time: '09:48', state: 'pending' },
];

export const TRUSTED_JOURNEY_CONTACTS: TrustedJourneyContact[] = [
  { name: 'Maya', relation: 'Primary guardian', tone: 'primary' },
  { name: 'Omar', relation: 'Backup guardian', tone: 'neutral' },
  { name: 'Sana', relation: 'Quiet observer', tone: 'success' },
];
