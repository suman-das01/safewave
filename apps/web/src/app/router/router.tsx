import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '@/app/layouts/AppLayout';
import { BootstrapPage } from '@/pages/bootstrap/BootstrapPage';
import { LandingPage } from '@/pages/landing/LandingPage';
import { HomePage } from '@/pages/home/HomePage';
import { GuardianPage } from '@/pages/guardian/GuardianPage';
import { FakeCallPage } from '@/pages/fake-call/FakeCallPage';
import { IncidentReportPage } from '@/pages/incident-report/IncidentReportPage';
import { JourneyModePage } from '@/pages/journey-mode/JourneyModePage';
import { SettingsPage } from '@/pages/settings/SettingsPage';
import { SOSPage } from '@/pages/sos/SOSPage';
import { RecoveryPage } from '@/pages/recovery/RecoveryPage';
import { OnboardingPage } from '@/pages/onboarding/OnboardingPage';
import { routePaths } from './routePaths';

export const router = createBrowserRouter([
  {
    path: routePaths.root,
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: routePaths.future.home.slice(1),
        element: <HomePage />,
      },
      {
        path: routePaths.future.guardian.slice(1),
        element: <GuardianPage />,
      },
      {
        path: routePaths.future.fakeCall.slice(1),
        element: <FakeCallPage />,
      },
      {
        path: routePaths.future.journey.slice(1),
        element: <JourneyModePage />,
      },
      {
        path: routePaths.future.report.slice(1),
        element: <IncidentReportPage />,
      },
      {
        path: routePaths.future.settings.slice(1),
        element: <SettingsPage />,
      },
      {
        path: routePaths.future.sos.slice(1),
        element: <SOSPage />,
      },
      {
        path: routePaths.future.recovery.slice(1),
        element: <RecoveryPage />,
      },
      {
        path: routePaths.onboarding.slice(1),
        element: <OnboardingPage />,
      },
      {
        path: routePaths.bootstrap.slice(1),
        element: <BootstrapPage />,
      },
    ],
  },
]);