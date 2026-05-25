import type { GuardianContactReaction, GuardianTimelineItem, GuardianWatchState } from '@/types/guardian';

export const GUARDIAN_STATES: { id: GuardianWatchState; title: string; description: string }[] = [
  { id: 'overview', title: 'Overview', description: 'Trusted-contact safety surface' },
  { id: 'safe', title: 'Safe', description: 'User is currently confirmed safe' },
  { id: 'journey', title: 'Journey', description: 'Live trip support is visible' },
  { id: 'warning', title: 'Warning', description: 'A quiet safety concern is present' },
  { id: 'escalation', title: 'Escalation', description: 'Guardian attention is requested' },
  { id: 'resolution', title: 'Resolution', description: 'The situation is closing calmly' },
];

export const GUARDIAN_TIMELINE: GuardianTimelineItem[] = [
  { label: 'Check-in received', detail: 'The user confirmed they were on route.', state: 'complete' },
  { label: 'Route watch active', detail: 'The journey stayed within the expected path.', state: 'current' },
  { label: 'Trusted update queued', detail: 'A quiet status update is ready for delivery.', state: 'pending' },
  { label: 'Recovery handoff', detail: 'A calm handoff will appear when safe.', state: 'pending' },
];

export const GUARDIAN_CONTACT_REACTIONS: GuardianContactReaction[] = [
  { name: 'Maya', role: 'Primary guardian', state: 'viewing', detail: 'Viewing the live safety card' },
  { name: 'Omar', role: 'Secondary guardian', state: 'responded', detail: 'Confirmed they can help' },
  { name: 'Sana', role: 'Backup guardian', state: 'muted', detail: 'Muted until escalation' },
];
