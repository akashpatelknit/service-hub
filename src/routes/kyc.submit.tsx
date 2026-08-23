import { createRoute } from '@tanstack/react-router';
import { Loader2 } from 'lucide-react';
import { BankDetailsStep } from '@/components/kyc/BankDetailsStep';
import { DocumentsStep } from '@/components/kyc/DocumentsStep';
import { PaymentStep } from '@/components/kyc/PaymentStep';
import { PersonalInfoStep } from '@/components/kyc/PersonalInfoStep';
import { RequireAuth } from '@/components/shared/RequireAuth';
import { useKycStatusRedirect } from '@/hooks/useKycGuard';
import { Route as RootRoute } from './__root';

function KycWizard() {
  const { kyc, isChecking, isError, error } = useKycStatusRedirect(['/kyc/submit']);

  if (isChecking) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <Loader2 className="size-6 animate-spin text-primary" />
      </div>
    );
  }

  if (isError) {
    return <div className="mx-auto max-w-lg px-4 py-12 text-sm text-danger">{error?.message ?? 'Could not load your KYC status.'}</div>;
  }

  const status = kyc?.status ?? 'draft';

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      {status === 'draft' && <PersonalInfoStep defaultValues={kyc?.info} />}
      {status === 'info_submitted' && <DocumentsStep defaultValues={kyc?.documents} />}
      {status === 'documents_submitted' && <BankDetailsStep defaultValues={kyc?.bankDetails} />}
      {(status === 'bank_details_submitted' || status === 'payment_completed') && <PaymentStep />}
    </div>
  );
}

function KycSubmitPage() {
  return (
    <RequireAuth returnTo="/kyc/submit">
      <KycWizard />
    </RequireAuth>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/kyc/submit',
  component: KycSubmitPage,
});
