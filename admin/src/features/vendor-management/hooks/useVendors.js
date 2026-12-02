import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { vendorManagementApi } from '../services/vendor-management.api';

const KEY = ['vendor-management', 'vendors'];

export const useVendors = (params = {}) =>
  useQuery({
    queryKey: [...KEY, params],
    queryFn: () => vendorManagementApi.list(params),
  });

export const useVendor = (id) =>
  useQuery({
    queryKey: [...KEY, id],
    queryFn: () => vendorManagementApi.getById(id),
    enabled: !!id,
  });

export const useUpdateVendorStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status, blockReason }) => vendorManagementApi.updateStatus(id, { status, blockReason }),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: KEY });
      queryClient.invalidateQueries({ queryKey: [...KEY, id] });
    },
  });
};
