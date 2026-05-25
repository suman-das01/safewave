import type { NavigationItem } from '@/types/navigation';

export const guardianStatuses = [
  { name: 'Maya', status: 'Online', tone: 'success' as const },
  { name: 'Omar', status: 'Ready to help', tone: 'primary' as const },
  { name: 'Sana', status: 'Muted for now', tone: 'neutral' as const },
];

export const trustedContacts = [
  { name: 'Maya Rahman', relation: 'Sister', priority: 'Primary' },
  { name: 'Omar Khan', relation: 'Friend', priority: 'Secondary' },
  { name: 'Sana Ali', relation: 'Roommate', priority: 'Backup' },
];

export const quickEmergencyTools: NavigationItem[] = [
  { label: 'Fake call', href: '/fake-call', description: 'Hold for stealth escape', disabled: false },
  { label: 'Share route', href: '/sos', description: 'Live journey update', disabled: true },
  { label: 'Record audio', href: '/sos', description: 'Capture evidence', disabled: true },
  { label: 'Call guardian', href: '/guardian', description: 'Trusted contact', disabled: true },
];
