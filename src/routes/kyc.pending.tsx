import { createRoute } from '@tanstack/react-router';
import { Loader2, RefreshCw } from 'lucide-react';
import { RequireAuth } from '@/components/shared/RequireAuth';
import { Button } from '@/components/ui/button';
import { useKycStatusRedirect } from '@/hooks/useKycGuard';
import { useLogout } from '@/queries/useAuthQueries';
import { Route as RootRoute } from './__root';

function KycPendingScreen() {
  const { isChecking, error } = useKycStatusRedirect(['/kyc/pending']);
  const logout = useLogout();

  if (isChecking) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <Loader2 className="size-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-svh max-w-md flex-col items-center justify-center px-4 py-12 text-center">
      <h1 className="text-xl font-semibold text-ink-primary">KYC under review</h1>
      <p className="mt-2 text-sm text-ink-secondary">
        We&apos;re reviewing your submission — we&apos;ll notify you once it&apos;s approved. This page checks for an update
        automatically.
      </p>
      {error && <p className="mt-3 text-sm text-danger">{error.message}</p>}

      <div className="mt-6 flex items-center gap-2 rounded-full bg-status-pending-bg px-3 py-1.5 text-xs font-medium text-status-pending-text">
        <RefreshCw className="size-3.5" />
        Checking periodically
      </div>

      <Button variant="ghost" className="mt-8" onClick={() => logout.mutate()} disabled={logout.isPending}>
        {logout.isPending ? 'Logging out…' : 'Log out'}
      </Button>
    </div>
  );
}

function KycPendingPage() {
  return (
    <RequireAuth returnTo="/kyc/pending">
      <KycPendingScreen />
    </RequireAuth>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/kyc/pending',
  component: KycPendingPage,
});
