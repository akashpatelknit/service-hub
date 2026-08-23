import type { ReactNode } from 'react';
import { BottomNav } from './BottomNav';
import { TopBar } from './TopBar';

/** Shared chrome for the main app (Jobs/Wallet/Profile) — mobile-first bottom tab bar + top bar with the availability toggle stub. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <TopBar />
      <main className="flex-1 pb-24">{children}</main>
      <BottomNav />
    </div>
  );
}
