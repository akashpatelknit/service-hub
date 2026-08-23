import { createRoute } from '@tanstack/react-router';
import { AppShell } from '@/components/layout/AppShell';
import { RequireApprovedVendor } from '@/components/shared/RequireApprovedVendor';
import { RequireAuth } from '@/components/shared/RequireAuth';
import { Route as RootRoute } from './__root';

// Placeholder — replaced with the wallet shell (balance + transaction list
// placeholder) in the Wallet phase. Full wallet logic is a separate future task.
function WalletPage() {
  return (
    <RequireAuth returnTo="/app/wallet">
      <RequireApprovedVendor>
        <AppShell>
          <div className="mx-auto max-w-lg px-4 py-12">
            <h1 className="text-2xl font-semibold text-ink-primary">Wallet</h1>
            <p className="mt-1 text-sm text-ink-secondary">Your balance and transactions will show up here — coming in a later phase.</p>
          </div>
        </AppShell>
      </RequireApprovedVendor>
    </RequireAuth>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/app/wallet',
  component: WalletPage,
});
