import { useState } from 'react';
import { createRoute } from '@tanstack/react-router';
import { toast } from 'sonner';
import { ShieldCheck } from 'lucide-react';
import { VendorPage } from '@/components/shared/VendorPage';
import { VendorPageHeader } from '@/components/vendor/VendorPageHeader';
import { VendorProfileForm } from '@/components/vendor/VendorProfileForm';
import { ChangePasswordForm } from '@/components/vendor/ChangePasswordForm';
import { LoadingState } from '@/components/vendor/LoadingState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useKycStatus } from '@/queries/useKycQueries';
import { useUpdateProfile } from '@/queries/useAuthQueries';
import { useAuthStore } from '@/store/authStore';
import type { VerificationDocStatus, VerificationDocument } from '@/api/types';
import { Route as RootRoute } from './__root';

const DOC_STATUS_LABEL: Record<VerificationDocStatus, string> = { verified: 'Verified', pending: 'Pending', required: 'Required' };
const DOC_STATUS_CLASS: Record<VerificationDocStatus, string> = {
  verified: 'bg-status-active-bg text-status-active-text border-status-active-border',
  pending: 'bg-status-pending-bg text-status-pending-text border-status-pending-border',
  required: 'bg-status-inactive-bg text-status-inactive-text border-status-inactive-border',
};

function ProfilePage() {
  const vendor = useAuthStore((state) => state.vendor);
  const { data: kyc, isLoading: kycLoading } = useKycStatus();
  const updateProfile = useUpdateProfile();
  // Local-only — no notification-preferences endpoint exists; unrelated to the
  // profile fields below, which are all real (see VendorProfileForm).
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const isVerified = kyc?.status === 'verified';
  const documents: VerificationDocument[] = [
    { label: 'Identity document', status: kyc?.documents ? (isVerified ? 'verified' : 'pending') : 'required' },
    { label: 'Selfie verification', status: kyc?.documents?.selfieImage ? (isVerified ? 'verified' : 'pending') : 'required' },
    { label: 'Bank details', status: kyc?.bankDetails ? (isVerified ? 'verified' : 'pending') : 'required' },
  ];
  const verifiedCount = documents.filter((d) => d.status === 'verified').length;

  if (!vendor) return null;

  return (
    <VendorPage returnTo="/app/profile">
      <VendorPageHeader title="Vendor Profile" description="Keep your profile information up to date." />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <VendorProfileForm vendor={vendor} />
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Verification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {kycLoading && <LoadingState rows={3} />}
              {!kycLoading && (
                <>
                  <div className="flex items-center gap-2 rounded-md bg-primary-subtle px-3 py-2 text-sm text-primary-subtle-text">
                    <ShieldCheck className="size-4 shrink-0" />
                    {verifiedCount} of {documents.length} verified
                  </div>
                  <ul className="space-y-2">
                    {documents.map((doc) => (
                      <li key={doc.label} className="flex items-center justify-between text-sm">
                        <span className="text-ink-secondary">{doc.label}</span>
                        <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${DOC_STATUS_CLASS[doc.status]}`}>
                          {DOC_STATUS_LABEL[doc.status]}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Account Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-ink-primary">Available for jobs</p>
                  <p className="text-xs text-ink-secondary">Turn off to stop receiving new assignments</p>
                </div>
                <Switch
                  checked={vendor.isAvailable}
                  disabled={updateProfile.isPending}
                  onCheckedChange={(checked) => {
                    updateProfile.mutate(
                      { isAvailable: checked },
                      {
                        onSuccess: () => toast.success(checked ? "You're now available for jobs" : 'You will not receive new job assignments'),
                        onError: (error) => toast.error(error.message || 'Could not update availability'),
                      },
                    );
                  }}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-ink-primary">Notifications</p>
                  <p className="text-xs text-ink-secondary">New requests, bookings & payments</p>
                </div>
                <Switch
                  checked={notificationsEnabled}
                  onCheckedChange={(checked) => {
                    setNotificationsEnabled(checked);
                    toast('Saved locally — notification preferences aren’t connected to the backend yet.');
                  }}
                />
              </div>
              <Separator />
              <div>
                <p className="mb-2 text-sm font-medium text-ink-primary">Change password</p>
                <ChangePasswordForm />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </VendorPage>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/app/profile',
  component: ProfilePage,
});
