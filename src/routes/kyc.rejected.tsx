import { createRoute } from '@tanstack/react-router';
import { Loader2 } from 'lucide-react';
import type { KycRejectionReason } from '@/api/types';
import { RequireAuth } from '@/components/shared/RequireAuth';
import { Button } from '@/components/ui/button';
import { useKycStatusRedirect } from '@/hooks/useKycGuard';
import { useLogout } from '@/queries/useAuthQueries';
import { useResubmitKyc } from '@/queries/useKycQueries';
import { Route as RootRoute } from './__root';

const REJECTION_REASON_LABELS: Record<KycRejectionReason, string> = {
  other: 'Other',
  document_not_verified: 'Document could not be verified',
  incomplete: 'Submission was incomplete',
  fraudulent: 'Submission flagged as fraudulent',
};

function KycRejectedScreen() {
  const { kyc, isChecking } = useKycStatusRedirect(['/kyc/rejected']);
  const resubmit = useResubmitKyc();
  const logout = useLogout();

  if (isChecking) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <Loader2 className="size-6 animate-spin text-primary" />
      </div>
    );
  }

  const reason = kyc?.rejectionReason;

  return (
    <div className="mx-auto flex min-h-svh max-w-md flex-col items-center justify-center px-4 py-12 text-center">
      <h1 className="text-xl font-semibold text-danger">KYC needs another look</h1>
      <p className="mt-2 text-sm text-ink-primary">{reason ? (REJECTION_REASON_LABELS[reason] ?? reason) : 'Your submission was rejected.'}</p>
      {kyc?.reviewComments && <p className="mt-1 text-sm text-ink-secondary">{kyc.reviewComments}</p>}

      {resubmit.isError && <p className="mt-3 text-sm text-danger">{resubmit.error.message}</p>}

      <Button size="lg" className="mt-6" onClick={() => resubmit.mutate()} disabled={resubmit.isPending}>
        {resubmit.isPending ? 'Reopening…' : 'Resubmit'}
      </Button>

      <Button variant="ghost" className="mt-4" onClick={() => logout.mutate()} disabled={logout.isPending}>
        {logout.isPending ? 'Logging out…' : 'Log out'}
      </Button>
    </div>
  );
}

function KycRejectedPage() {
  return (
    <RequireAuth returnTo="/kyc/rejected">
      <KycRejectedScreen />
    </RequireAuth>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/kyc/rejected',
  component: KycRejectedPage,
});
