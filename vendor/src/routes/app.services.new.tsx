import { createRoute, useNavigate } from '@tanstack/react-router';
import { VendorPage } from '@/components/shared/VendorPage';
import { VendorPageHeader } from '@/components/vendor/VendorPageHeader';
import { VendorServiceForm } from '@/components/vendor/VendorServiceForm';
import { useCreateService } from '@/queries/useServiceQueries';
import type { ServiceFormValues } from '@/validators/serviceSchemas';
import { Route as RootRoute } from './__root';

function NewServicePage() {
  const navigate = useNavigate();
  const createService = useCreateService();

  function onSubmit(values: ServiceFormValues) {
    createService.mutate(
      { ...values, status: 'active' },
      { onSuccess: () => navigate({ to: '/app/services' }) },
    );
  }

  return (
    <VendorPage returnTo="/app/services/new">
      <VendorPageHeader title="Add Service" description="Add a new service you offer to customers." />
      <div className="mx-auto max-w-2xl">
        <VendorServiceForm onSubmit={onSubmit} isPending={createService.isPending} submitLabel="Add Service" />
      </div>
    </VendorPage>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/app/services/new',
  component: NewServicePage,
});
