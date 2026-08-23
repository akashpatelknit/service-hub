import type { ReactNode } from 'react';
import { useRequireApprovedVendor } from '@/hooks/useKycGuard';

/** Nest inside RequireAuth — gates Jobs/Wallet/Profile behind a verified KYC record, redirecting to the right KYC screen otherwise. */
export function RequireApprovedVendor({ children }: { children: ReactNode }) {
  const { isChecking, isApproved } = useRequireApprovedVendor();

  if (isChecking || !isApproved) {
    return <div className="flex min-h-svh items-center justify-center px-4 text-center text-sm text-ink-secondary">Checking your account…</div>;
  }

  return <>{children}</>;
}
