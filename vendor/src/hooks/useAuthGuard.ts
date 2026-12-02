import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useAuthStore } from '@/store/authStore';

/**
 * Gates a page's content on being logged in. Waits for `isInitialized` (the
 * boot-time GET /auth/vendor/me settling — see useAuthQueries.ts's useMe) before
 * redirecting, so a logged-in vendor whose session hasn't finished restoring yet
 * doesn't get bounced to /login by mistake. Ported from service-hub-customer's
 * useAuthGuard.ts. KYC-status gating (draft/pending/rejected/verified routing) is
 * a separate, additional guard — see useKycGuard.ts, added in the KYC phase.
 */
export function useRequireAuth(returnTo: string) {
  const navigate = useNavigate();
  const vendor = useAuthStore((state) => state.vendor);
  const isInitialized = useAuthStore((state) => state.isInitialized);

  useEffect(() => {
    if (isInitialized && !vendor) {
      navigate({ to: '/login', search: { returnTo } });
    }
  }, [isInitialized, vendor, navigate, returnTo]);

  return { isChecking: !isInitialized, isAuthenticated: Boolean(vendor) };
}
