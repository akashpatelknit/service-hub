import type { ListVendorOrdersParams } from '@/api/types';

/**
 * Single source of truth for query keys so cache invalidation (queryClient.invalidateQueries)
 * stays consistent across the app — every hook in src/queries reads its key from here rather
 * than building ad hoc arrays.
 */
export const queryKeys = {
  auth: {
    me: () => ['auth', 'me'] as const,
  },
  kyc: {
    status: () => ['kyc', 'status'] as const,
  },
  bookings: {
    lists: () => ['bookings', 'list'] as const,
    list: (filters?: ListVendorOrdersParams) => ['bookings', 'list', filters] as const,
    detail: (orderNumber: string | undefined) => ['bookings', orderNumber] as const,
  },
  services: {
    lists: () => ['services', 'list'] as const,
    detail: (id: string | undefined) => ['services', id] as const,
  },
  serviceOfferRequests: {
    available: (params?: { page?: number; limit?: number; category?: string; search?: string }) =>
      ['service-offer-requests', 'available', params] as const,
    mine: (params?: { status?: string; page?: number; limit?: number }) =>
      ['service-offer-requests', 'mine', params] as const,
  },
  earnings: {
    summary: () => ['earnings', 'summary'] as const,
  },
  activity: {
    list: () => ['activity', 'list'] as const,
  },
  notifications: {
    list: () => ['notifications', 'list'] as const,
  },
} as const;
