import { createRoute, Navigate } from '@tanstack/react-router';
import { kycDestination } from '@/hooks/useKycGuard';
import { useKycStatus } from '@/queries/useKycQueries';
import { useAuthStore } from '@/store/authStore';
import { Route as RootRoute } from './__root';

/** Only mounted once a vendor session is confirmed — keeps the KYC status query from firing (and 401ing) while logged out. */
function KycAwareRedirect() {
  const kycQuery = useKycStatus();

  if (!kycQuery.isFetched) {
    return <div className="flex min-h-svh items-center justify-center text-sm text-ink-secondary">Loading…</div>;
  }

  return <Navigate to={kycDestination(kycQuery.data)} />;
}

/** "/" has no UI of its own — it just routes to the right place once the boot-time session check (and, once logged in, the KYC status check) has settled. */
function IndexRedirect() {
  const isInitialized = useAuthStore((state) => state.isInitialized);
  const vendor = useAuthStore((state) => state.vendor);

  if (!isInitialized) {
    return <div className="flex min-h-svh items-center justify-center text-sm text-ink-secondary">Loading…</div>;
  }

  if (!vendor) {
    return <Navigate to="/login" />;
  }

  return <KycAwareRedirect />;
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/',
  component: IndexRedirect,
});
