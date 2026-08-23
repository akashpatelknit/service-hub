import { useQuery } from '@tanstack/react-query';
import { orderManagementApi } from '../services/order-management.api';

// Recommendations are time-sensitive (vendor availability/workload can change between
// opening the modal and confirming) — staleTime: 0 and enabled only while the modal is
// open, so it refetches fresh every time rather than serving a cached list.
export const useVendorCandidates = (orderId, enabled) =>
  useQuery({
    queryKey: ['order-management', 'vendor-candidates', orderId],
    queryFn: () => orderManagementApi.getVendorCandidates(orderId),
    enabled: Boolean(orderId) && enabled,
    staleTime: 0,
  });
