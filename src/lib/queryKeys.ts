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
  jobs: {
    lists: () => ['jobs', 'list'] as const,
    list: (filters?: ListVendorOrdersParams) => ['jobs', 'list', filters] as const,
    detail: (orderNumber: string | undefined) => ['jobs', orderNumber] as const,
  },
  wallet: {
    summary: () => ['wallet', 'summary'] as const,
  },
} as const;
