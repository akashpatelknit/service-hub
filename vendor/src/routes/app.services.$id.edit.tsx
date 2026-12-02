import { createRoute, useNavigate } from '@tanstack/react-router';
import { VendorPage } from '@/components/shared/VendorPage';
import { VendorPageHeader } from '@/components/vendor/VendorPageHeader';
import { VendorServiceForm } from '@/components/vendor/VendorServiceForm';
import { ErrorState } from '@/components/vendor/ErrorState';
import { LoadingState } from '@/components/vendor/LoadingState';
import { useUpdateService, useVendorService } from '@/queries/useServiceQueries';
import type { ServiceFormValues } from '@/validators/serviceSchemas';
import { Route as RootRoute } from './__root';

function EditServicePage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { data: service, isLoading, isError, refetch } = useVendorService(id);
  const updateService = useUpdateService(id);

  function onSubmit(values: ServiceFormValues) {
    if (!service) return;
    updateService.mutate(
      { ...values, status: service.status },
      { onSuccess: () => navigate({ to: '/app/services' }) },
    );
  }

  return (
    <VendorPage returnTo={`/app/services/${id}/edit`}>
      <VendorPageHeader title="Edit Service" description="Update this service's details and pricing." />

      {isLoading && <LoadingState rows={4} />}
      {isError && <ErrorState description="We couldn't load this service." onRetry={() => refetch()} />}
      {!isLoading && !isError && !service && <ErrorState title="Service not found" description="This service may have been removed." />}

      {service && (
        <div className="mx-auto max-w-2xl">
          <VendorServiceForm defaultValues={service} onSubmit={onSubmit} isPending={updateService.isPending} submitLabel="Save Changes" />
        </div>
      )}
    </VendorPage>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/app/services/$id/edit',
  component: EditServicePage,
});
