import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

export type AppShellState = {
  navigationOpen: boolean;
  setNavigationOpen: (open: boolean) => void;
  toggleNavigation: () => void;
};

const AppShellContext = createContext<AppShellState | undefined>(undefined);

export function AppShellProvider({ children }: { children: ReactNode }) {
  const [navigationOpen, setNavigationOpen] = useState(false);

  const value = useMemo<AppShellState>(
    () => ({
      navigationOpen,
      setNavigationOpen,
      toggleNavigation: () => setNavigationOpen((current) => !current),
    }),
    [navigationOpen],
  );

  return <AppShellContext.Provider value={value}>{children}</AppShellContext.Provider>;
}

export function useAppShell() {
  const context = useContext(AppShellContext);
  if (!context) {
    throw new Error('useAppShell must be used within AppShellProvider');
  }

  return context;
}
