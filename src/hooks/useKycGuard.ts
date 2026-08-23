import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import type { KycRecord } from '@/api/types';
import { useKycStatus } from '@/queries/useKycQueries';

/**
 * Single source of truth for status → route mapping, shared by the app-shell guard
 * (useRequireApprovedVendor) and each KYC screen's own self-correcting redirect
 * (useKycStatusRedirect) so both always agree. Mirrors the Expo app's
 * app/(auth)/kyc-pending.tsx status switch, split across three routes instead of one
 * screen: 'bank_details_submitted' and 'payment_completed' both still need the
 * payment step, so both route to the wizard, matching the Expo behavior exactly.
 */
export function kycDestination(kyc: KycRecord | null | undefined): string {
  if (!kyc) return '/kyc/submit';
  switch (kyc.status) {
    case 'draft':
    case 'info_submitted':
    case 'documents_submitted':
    case 'bank_details_submitted':
    case 'payment_completed':
      return '/kyc/submit';
    case 'pending_verification':
      return '/kyc/pending';
    case 'rejected':
      return '/kyc/rejected';
    case 'verified':
      return '/app/jobs';
  }
}

/** Gates the main app (Jobs/Wallet/Profile) behind an approved KYC record. Assumes auth is already confirmed (nest inside RequireAuth). */
export function useRequireApprovedVendor() {
  const navigate = useNavigate();
  const { data: kyc, isFetched } = useKycStatus();

  useEffect(() => {
    if (isFetched && kyc?.status !== 'verified') {
      navigate({ to: kycDestination(kyc) });
    }
  }, [isFetched, kyc, navigate]);

  return { isChecking: !isFetched, isApproved: kyc?.status === 'verified' };
}

/** Used by the KYC wizard/pending/rejected screens to bounce away once status has moved past what that screen is for (e.g. verified while the tab was in the background). */
export function useKycStatusRedirect(allowedRoutes: string[]) {
  const navigate = useNavigate();
  const query = useKycStatus();

  useEffect(() => {
    if (!query.isFetched) return;
    const dest = kycDestination(query.data);
    if (!allowedRoutes.includes(dest)) {
      navigate({ to: dest });
    }
    // allowedRoutes is a fresh array literal per render at the call site — comparing by
    // content isn't worth the complexity here, and it never actually changes per route.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.isFetched, query.data, navigate]);

  return { kyc: query.data, isChecking: !query.isFetched, isError: query.isError, error: query.error };
}
