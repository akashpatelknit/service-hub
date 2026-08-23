import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { bookingsApi } from '@/api/bookings';
import type { ListVendorOrdersParams, ServiceOrderStatus } from '@/api/types';
import type { NormalizedApiError } from '@/api/client';
import { queryKeys } from '@/lib/queryKeys';

export function useBookings(params?: ListVendorOrdersParams) {
  return useQuery({
    queryKey: queryKeys.bookings.list(params),
    queryFn: () => bookingsApi.list(params),
  });
}

export function useBooking(orderNumber: string | undefined) {
  return useQuery({
    queryKey: queryKeys.bookings.detail(orderNumber),
    queryFn: () => bookingsApi.get(orderNumber as string),
    enabled: Boolean(orderNumber),
  });
}

export function useUpdateBookingStatus(orderNumber: string) {
  const queryClient = useQueryClient();
  return useMutation<Awaited<ReturnType<typeof bookingsApi.updateStatus>>, NormalizedApiError, ServiceOrderStatus>({
    mutationFn: (status) => bookingsApi.updateStatus(orderNumber, status),
    onSuccess: (booking) => {
      queryClient.setQueryData(queryKeys.bookings.detail(orderNumber), booking);
      queryClient.invalidateQueries({ queryKey: queryKeys.bookings.lists() });
    },
  });
}
