import { useState } from 'react';
import { createRoute } from '@tanstack/react-router';
import { toast } from 'sonner';
import { ClipboardList, Wrench } from 'lucide-react';
import { VendorPage } from '@/components/shared/VendorPage';
import { VendorPageHeader } from '@/components/vendor/VendorPageHeader';
import { AvailableServiceCard } from '@/components/vendor/AvailableServiceCard';
import { ServiceOfferRequestCard } from '@/components/vendor/ServiceOfferRequestCard';
import { ConfirmActionModal } from '@/components/vendor/ConfirmActionModal';
import { EmptyState } from '@/components/vendor/EmptyState';
import { ErrorState } from '@/components/vendor/ErrorState';
import { LoadingState } from '@/components/vendor/LoadingState';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  useAvailableServices,
  useMyServiceOfferRequests,
  useRequestService,
  useWithdrawServiceRequest,
} from '@/queries/useServiceOfferRequestQueries';
import type { CatalogTargetSummary, ServiceOfferRequest } from '@/api/types';
import { Route as RootRoute } from './__root';

const BROWSE_LIMIT = 100;

// A vendor requests approval to offer everything under a catalog Category (e.g. "AC",
// broadest) or Subcategory (e.g. "AC Repair", narrower) here — never an individual
// leaf Service. An admin reviews it from the admin dashboard, and only once approved
// does that category/subcategory join this vendor's assignable pool. This screen
// never shows actual bookings/orders — it's strictly the capability-request
// lifecycle (browse, request, track status, withdraw).
function RequestsListPage() {
  const [tab, setTab] = useState<'browse' | 'mine'>('browse');
  const [withdrawTarget, setWithdrawTarget] = useState<ServiceOfferRequest | null>(null);
  const [requestingId, setRequestingId] = useState<string | null>(null);

  const available = useAvailableServices({ limit: BROWSE_LIMIT });
  const mine = useMyServiceOfferRequests({ limit: BROWSE_LIMIT });
  const requestService = useRequestService();
  const withdrawRequest = useWithdrawServiceRequest();

  const availableItems = available.data?.items ?? [];
  const myRequests = mine.data?.items ?? [];

  const handleRequest = async (target: CatalogTargetSummary | { _id: string; name: string; targetType: 'category' | 'subcategory' }) => {
    setRequestingId(target._id);
    try {
      await requestService.mutateAsync({ targetType: target.targetType, targetId: target._id });
      toast.success(`Request sent for ${target.name} — awaiting admin approval`);
    } catch (error) {
      toast.error((error as { message?: string })?.message || 'Could not send request');
    } finally {
      setRequestingId(null);
    }
  };

  const handleWithdraw = async () => {
    if (!withdrawTarget) return;
    try {
      await withdrawRequest.mutateAsync(withdrawTarget._id);
      toast.success('Request withdrawn');
      setWithdrawTarget(null);
    } catch (error) {
      toast.error((error as { message?: string })?.message || 'Could not withdraw request');
    }
  };

  return (
    <VendorPage returnTo="/app/requests">
      <VendorPageHeader
        title="Request Service"
        description="Request approval to offer a whole category (e.g. AC) or a specific subcategory (e.g. AC Repair). Once an admin approves it, you'll start getting jobs for it."
      />

      <div className="mb-4">
        <Tabs value={tab} onValueChange={(v) => setTab(v as 'browse' | 'mine')}>
          <TabsList>
            <TabsTrigger value="browse">Browse Catalog</TabsTrigger>
            <TabsTrigger value="mine">My Requests</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {tab === 'browse' && (
        <>
          {available.isLoading && <LoadingState rows={4} />}
          {available.isError && <ErrorState description="We couldn't load the service catalog." onRetry={() => available.refetch()} />}
          {!available.isLoading && !available.isError && availableItems.length === 0 && (
            <EmptyState
              icon={Wrench}
              title="No services available to request"
              description="You've already requested or been approved for every active category and subcategory in the catalog."
            />
          )}
          {!available.isLoading && !available.isError && availableItems.length > 0 && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {availableItems.map((item) => (
                <AvailableServiceCard key={item._id} target={item} onRequest={handleRequest} isRequesting={requestingId === item._id} />
              ))}
            </div>
          )}
        </>
      )}

      {tab === 'mine' && (
        <>
          {mine.isLoading && <LoadingState rows={4} />}
          {mine.isError && <ErrorState description="We couldn't load your requests." onRetry={() => mine.refetch()} />}
          {!mine.isLoading && !mine.isError && myRequests.length === 0 && (
            <EmptyState icon={ClipboardList} title="No requests yet" description="Categories or subcategories you request will show up here." />
          )}
          {!mine.isLoading && !mine.isError && myRequests.length > 0 && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {myRequests.map((request) => (
                <ServiceOfferRequestCard
                  key={request._id}
                  request={request}
                  onWithdraw={setWithdrawTarget}
                  onRequestAgain={(r) => handleRequest({ _id: r.target._id, name: r.target.name, targetType: r.targetType })}
                  isWithdrawing={withdrawRequest.isPending && withdrawTarget?._id === request._id}
                  isRequestingAgain={requestService.isPending && requestingId === request.target._id}
                />
              ))}
            </div>
          )}
        </>
      )}

      <ConfirmActionModal
        open={!!withdrawTarget}
        onOpenChange={(open) => !open && setWithdrawTarget(null)}
        title="Withdraw request?"
        description={`This withdraws your pending request to offer "${withdrawTarget?.target.name}". You can request it again later.`}
        confirmLabel="Withdraw"
        destructive
        isLoading={withdrawRequest.isPending}
        onConfirm={handleWithdraw}
      />
    </VendorPage>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/app/requests',
  component: RequestsListPage,
});
