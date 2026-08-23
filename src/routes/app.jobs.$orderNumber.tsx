import { createRoute } from '@tanstack/react-router';
import { AppShell } from '@/components/layout/AppShell';
import { RequireApprovedVendor } from '@/components/shared/RequireApprovedVendor';
import { RequireAuth } from '@/components/shared/RequireAuth';
import { Route as RootRoute } from './__root';

// Placeholder — replaced with the real job detail + status-transition actions in
// the Jobs phase.
function JobDetailPage() {
  const { orderNumber } = Route.useParams();

  return (
    <RequireAuth returnTo={`/app/jobs/${orderNumber}`}>
      <RequireApprovedVendor>
        <AppShell>
          <div className="mx-auto max-w-lg px-4 py-12">
            <h1 className="text-2xl font-semibold text-ink-primary">Job {orderNumber}</h1>
            <p className="mt-1 text-sm text-ink-secondary">Job details and status actions are coming in a later phase.</p>
          </div>
        </AppShell>
      </RequireApprovedVendor>
    </RequireAuth>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/app/jobs/$orderNumber',
  component: JobDetailPage,
});
