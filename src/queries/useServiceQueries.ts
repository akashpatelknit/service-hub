import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { servicesApi, type ServiceInput } from '@/api/services';
import type { VendorServiceStatus } from '@/api/types';
import { queryKeys } from '@/lib/queryKeys';

export function useVendorServices() {
  return useQuery({
    queryKey: queryKeys.services.lists(),
    queryFn: servicesApi.list,
  });
}

export function useVendorService(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.services.detail(id),
    queryFn: () => servicesApi.get(id as string),
    enabled: Boolean(id),
  });
}

export function useCreateService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ServiceInput) => servicesApi.create(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.services.lists() }),
  });
}

export function useUpdateService(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ServiceInput) => servicesApi.update(id, input),
    onSuccess: (updated) => {
      if (!updated) return;
      queryClient.setQueryData(queryKeys.services.detail(id), updated);
      queryClient.invalidateQueries({ queryKey: queryKeys.services.lists() });
    },
  });
}

export function useSetServiceStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: VendorServiceStatus }) => servicesApi.setStatus(id, status),
    onSuccess: (updated) => {
      if (!updated) return;
      queryClient.setQueryData(queryKeys.services.detail(updated.id), updated);
      queryClient.invalidateQueries({ queryKey: queryKeys.services.lists() });
    },
  });
}
