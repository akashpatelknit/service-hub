import { useState } from 'react';
import { createRoute } from '@tanstack/react-router';
import { format, parseISO } from 'date-fns';
import { Check, CircleAlert, MapPin } from 'lucide-react';
import { VendorPage } from '@/components/shared/VendorPage';
import { VendorPageHeader } from '@/components/vendor/VendorPageHeader';
import { BookingStatusBadge } from '@/components/vendor/BookingStatusBadge';
import { ConfirmActionModal } from '@/components/vendor/ConfirmActionModal';
import { ErrorState } from '@/components/vendor/ErrorState';
import { LoadingState } from '@/components/vendor/LoadingState';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useBooking, useUpdateBookingStatus } from '@/queries/useBookingQueries';
import { VENDOR_SERVICE_ORDER_TRANSITIONS, type ServiceOrderStatus } from '@/api/types';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';
import { Route as RootRoute } from './__root';

const STATUS_LABEL: Record<ServiceOrderStatus, string> = {
  pending: 'Request received',
  confirmed: 'Request accepted',
  assigned: 'Assigned to you',
  'in-progress': 'Service in progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

const TRANSITION_LABEL: Record<ServiceOrderStatus, string> = {
  pending: 'Mark pending',
  confirmed: 'Mark confirmed',
  assigned: 'Mark assigned',
  'in-progress': 'Mark In Progress',
  completed: 'Mark Completed',
  cancelled: 'Cancel',
};

function BookingDetailPage() {
  const { orderNumber } = Route.useParams();
  const { data: booking, isLoading, isError, refetch } = useBooking(orderNumber);
  const updateStatus = useUpdateBookingStatus(orderNumber);
  const [pendingTransition, setPendingTransition] = useState<ServiceOrderStatus | null>(null);

  return (
    <VendorPage returnTo={`/app/bookings/${orderNumber}`}>
      <VendorPageHeader title={`Booking #${orderNumber}`} description="Full details for this booking." />

      {isLoading && <LoadingState rows={4} />}
      {isError && <ErrorState description="We couldn't load this booking." onRetry={() => refetch()} />}

      {booking && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-base">Service</CardTitle>
                <BookingStatusBadge status={booking.status} />
              </CardHeader>
              <CardContent className="space-y-3 pt-0">
                {booking.items.map((item, i) => (
                  <div key={i} className="flex items-start justify-between border-b border-line pb-3 last:border-b-0 last:pb-0">
                    <div>
                      <p className="font-medium text-ink-primary">{item.serviceNameSnapshot}</p>
                      <p className="text-sm text-ink-secondary">{item.durationSnapshot} mins</p>
                      {item.addonsSnapshot.length > 0 && (
                        <ul className="mt-1 space-y-0.5 text-xs text-ink-secondary">
                          {item.addonsSnapshot.map((addon) => (
                            <li key={addon.name}>
                              + {addon.name} ({formatCurrency(addon.price)})
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <span className="font-medium text-ink-primary">{formatCurrency(item.priceSnapshot)}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Schedule</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 pt-0 text-sm">
                <p className="text-ink-primary">
                  {format(parseISO(booking.scheduledDate), 'EEEE, MMM d, yyyy')} · {booking.scheduledSlot}
                </p>
                <p className="flex items-start gap-1.5 text-ink-secondary">
                  <MapPin className="mt-0.5 size-4 shrink-0" />
                  {booking.addressSnapshot.fullAddress}, {booking.addressSnapshot.city}, {booking.addressSnapshot.state} {booking.addressSnapshot.pincode}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Customer</CardTitle>
              </CardHeader>
              <CardContent className="flex items-start gap-2 pt-0 text-sm text-ink-secondary">
                <CircleAlert className="mt-0.5 size-4 shrink-0 text-ink-muted" />
                Customer contact details aren't available for this order yet.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Booking Timeline</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-4">
                  {booking.statusHistory.map((entry, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-status-active-bg text-status-active-text">
                        <Check className="size-3.5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-ink-primary">{STATUS_LABEL[entry.status]}</p>
                        <p className="text-xs text-ink-muted">{format(parseISO(entry.changedAt), 'MMM d, yyyy · h:mm a')}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Financial Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 pt-0 text-sm">
                <div className="flex justify-between">
                  <span className="text-ink-secondary">Total amount</span>
                  <span className="font-semibold text-ink-primary">{formatCurrency(booking.totalAmount)}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Actions</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2 pt-0">
                {(VENDOR_SERVICE_ORDER_TRANSITIONS[booking.status] ?? []).map((nextStatus) => (
                  <Button key={nextStatus} onClick={() => setPendingTransition(nextStatus)}>
                    {TRANSITION_LABEL[nextStatus]}
                  </Button>
                ))}
                {(VENDOR_SERVICE_ORDER_TRANSITIONS[booking.status] ?? []).length === 0 && (
                  <p className={cn('text-sm text-ink-secondary')}>No further actions available for this booking.</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {booking && pendingTransition && (
        <ConfirmActionModal
          open={Boolean(pendingTransition)}
          onOpenChange={(open) => !open && setPendingTransition(null)}
          title={TRANSITION_LABEL[pendingTransition]}
          description={`This will update booking #${booking.orderNumber} to "${STATUS_LABEL[pendingTransition]}".`}
          confirmLabel="Confirm"
          isLoading={updateStatus.isPending}
          onConfirm={() =>
            updateStatus.mutate(pendingTransition, {
              onSuccess: () => setPendingTransition(null),
            })
          }
        />
      )}
    </VendorPage>
  );
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/app/bookings/$orderNumber',
  component: BookingDetailPage,
});
