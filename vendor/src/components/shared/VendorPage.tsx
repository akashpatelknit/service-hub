import type { ReactNode } from 'react';
import { RequireAuth } from './RequireAuth';
import { RequireApprovedVendor } from './RequireApprovedVendor';
import { VendorLayout } from '@/components/layout/VendorLayout';

/** Composes the auth guard + KYC guard + chrome every /app/* route needs, so each route file only supplies its own content. */
export function VendorPage({ returnTo, children }: { returnTo: string; children: ReactNode }) {
  return (
    <RequireAuth returnTo={returnTo}>
      <RequireApprovedVendor>
        <VendorLayout>{children}</VendorLayout>
      </RequireApprovedVendor>
    </RequireAuth>
  );
}
