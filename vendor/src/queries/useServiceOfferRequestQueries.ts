import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { serviceOfferRequestsApi } from '@/api/serviceOfferRequests';
import type { ListServiceOfferRequestsParams, ServiceOfferTargetType } from '@/api/types';
import { queryKeys } from '@/lib/queryKeys';

export function useAvailableServices(params?: { page?: number; limit?: number; category?: string; search?: string }) {
  return useQuery({
    queryKey: queryKeys.serviceOfferRequests.available(params),
    queryFn: () => serviceOfferRequestsApi.listAvailable(params),
  });
}

export function useMyServiceOfferRequests(params?: ListServiceOfferRequestsParams) {
  return useQuery({
    queryKey: queryKeys.serviceOfferRequests.mine(params),
    queryFn: () => serviceOfferRequestsApi.listMine(params),
  });
}

// Also re-requesting a previously-rejected category/subcategory — the backend resets
// the same record to pending rather than creating a duplicate (unique on
// {vendor, targetType, target}).
export function useRequestService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ targetType, targetId }: { targetType: ServiceOfferTargetType; targetId: string }) =>
      serviceOfferRequestsApi.request(targetType, targetId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['service-offer-requests'] });
    },
  });
}

export function useWithdrawServiceRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => serviceOfferRequestsApi.withdraw(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['service-offer-requests'] });
    },
  });
}
