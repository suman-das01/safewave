import { ROUTES } from './routes';
import type { NavigationSection } from '@/types/navigation';

export const NAVIGATION_SECTIONS: NavigationSection[] = [
  {
    label: 'Core',
    items: [
      {
        label: 'Home',
        href: ROUTES.future.home,
        description: 'Safety dashboard',
      },
      {
        label: 'SOS',
        href: ROUTES.future.sos,
        description: 'Emergency entry',
        disabled: false,
      },
      {
        label: 'Guardian',
        href: ROUTES.future.guardian,
        description: 'Trusted contact watch',
        disabled: false,
      },
      {
        label: 'Fake call',
        href: ROUTES.future.fakeCall,
        description: 'Discreet escape',
        disabled: false,
      },
      {
        label: 'Journey',
        href: ROUTES.future.journey,
        description: 'Protected travel mode',
        disabled: false,
      },
      {
        label: 'Recovery',
        href: ROUTES.future.recovery,
        description: 'Post-incident cooldown',
        disabled: false,
      },
    ],
  },
  {
    label: 'Records',
    items: [
      {
        label: 'Incident report',
        href: ROUTES.future.report,
        description: 'Private evidence vault',
        disabled: false,
      },
    ],
  },
  {
    label: 'Account',
    items: [
      {
        label: 'Settings',
        href: ROUTES.future.settings,
        description: 'Future preferences',
        disabled: false,
      },
    ],
  },
];