import { useMemo, useState } from 'react';
import { createRoute, Link } from '@tanstack/react-router';
import { Plus, Wrench } from 'lucide-react';
import { VendorPage } from '@/components/shared/VendorPage';
import { VendorPageHeader } from '@/components/vendor/VendorPageHeader';
import { ServiceCard } from '@/components/vendor/ServiceCard';
import { EmptyState } from '@/components/vendor/EmptyState';
import { ErrorState } from '@/components/vendor/ErrorState';
import { LoadingState } from '@/components/vendor/LoadingState';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { useSetServiceStatus, useVendorServices } from '@/queries/useServiceQueries';
import type { VendorServiceStatus } from '@/api/types';
import { Route as RootRoute } from './__root';

type ServiceTab = 'active' | 'inactive';

function ServicesListPage() {
  const { data: services, isLoading, isError, refetch } = useVendorServices();
  const setStatus = useSetServiceStatus();
  const [tab, setTab] = useState<ServiceTab>('active');

  const filtered = useMemo(() => (services ?? []).filter((s) => s.status === tab), [services, tab]);

  function handleToggleStatus(id: string, current: VendorServiceStatus) {
    setStatus.mutate({ id, status: current === 'active' ? 'inactive' : 'active' });
  }

  return (
    <VendorPage returnTo="/app/services">
      <VendorPageHeader
        title="Services"
        description="Manage the services you offer and their pricing."
        action={
          <Button asChild>
            <Link to="/app/services/new">
              <Plus className="size-4" />
              Add Service
            </Link>
          </Button>
        }
      />

      <div className="mb-4">
        <Tabs value={tab} onValueChange={(v) => setTab(v as ServiceTab)}>
          <TabsList>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="inactive">Inactive</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {isLoading && <LoadingState rows={3} />}
      {isError && <ErrorState description="We couldn't load your services." onRetry={() => refetch()} />}
      {!isLoading && !isError && filtered.length === 0 && (
        <EmptyState
          icon={Wrench}
          title={tab === 'active' ? 'No active services' : 'No inactive services'}
          description={tab === 'active' ? 'Add a service so customers can book you.' : 'Services you pause will show up here.'}
          action={
            tab === 'active' ? (
              <Button asChild size="sm">
                <Link to="/app/services/new">Add Service</Link>
              </Button>
            ) : undefined
          }
        />
      )}
      {!isLoading && !isError && filtered.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((service) => (
            <ServiceCard key={service.id} service={service} onToggleStatus={(s) => handleToggleStatus(s.id, s.status)} />
          ))}
        </div>
      )}
    </VendorPage>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/app/services',
  component: ServicesListPage,
});
