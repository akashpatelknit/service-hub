import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { orderManagementApi } from '../services/order-management.api';

const KEY = ['order-management', 'orders'];

export const useOrders = (params = {}) => useQuery({ queryKey: [...KEY, params], queryFn: () => orderManagementApi.list(params) });

export const useOrder = (id) =>
  useQuery({ queryKey: [...KEY, id], queryFn: () => orderManagementApi.getById(id), enabled: Boolean(id) });

export const useUpdateOrderStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) => orderManagementApi.updateStatus(id, status),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: KEY });
      qc.invalidateQueries({ queryKey: [...KEY, id] });
    },
  });
};

export const useAssignVendor = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, vendorId }) => orderManagementApi.assignVendor(id, vendorId),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: KEY });
      qc.invalidateQueries({ queryKey: [...KEY, id] });
    },
  });
};
