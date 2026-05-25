import { AnimatePresence, motion } from 'framer-motion';
import { Outlet, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { AppBottomNav } from '@/components/layout/AppBottomNav';
import { AppScreenFrame } from '@/components/layout/AppScreenFrame';
import { AppTopBar } from '@/components/layout/AppTopBar';
import { MobileShellFrame } from '@/components/layout/MobileShellFrame';
import { AppShell } from './AppShell';

export function AppLayout() {
  const location = useLocation();
  const isLanding = location.pathname === ROUTES.root;
  const isOnboarding = location.pathname === ROUTES.onboarding;
  const isEmergency = location.pathname === ROUTES.future.sos;

  if (isLanding) {
    return (
      <AppShell>
        <Outlet />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <AppTopBar
        mode={isEmergency ? 'emergency' : isOnboarding ? 'onboarding' : 'default'}
        progressLabel={isOnboarding ? 'Secure setup' : undefined}
      />

      <main
        className={
          isOnboarding || isEmergency
            ? 'safe-px flex-1 pb-8'
            : 'safe-px flex-1 pb-[calc(var(--bottom-bar-height)+env(safe-area-inset-bottom))] md:pb-8'
        }
      >
        <MobileShellFrame className="md:mt-6 md:overflow-hidden">
          <AppScreenFrame>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={location.pathname}
                variants={{
                  hidden: { opacity: 0, y: 8, filter: 'blur(2px)' },
                  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
                }}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, y: -6, filter: 'blur(2px)' }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 flex-col"
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </AppScreenFrame>
        </MobileShellFrame>
      </main>

      {isOnboarding || isEmergency ? null : <AppBottomNav />}
    </AppShell>
  );
}