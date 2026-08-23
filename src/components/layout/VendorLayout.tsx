import type { ReactNode } from 'react';
import { VendorBottomNav } from './VendorBottomNav';
import { VendorHeader } from './VendorHeader';
import { VendorSidebar } from './VendorSidebar';

/** Shared chrome for every /app/* screen — desktop sidebar + header, mobile header + bottom nav. Replaces the old 3-tab AppShell now that the vendor portal has 6 sections. */
export function VendorLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-svh bg-background">
      <VendorSidebar />
      <div className="flex min-h-svh flex-col lg:pl-60">
        <VendorHeader />
        <main className="flex-1 pb-20 lg:pb-8">
          <div className="mx-auto w-full max-w-6xl px-4 py-6 lg:px-8">{children}</div>
        </main>
      </div>
      <VendorBottomNav />
    </div>
  );
}
