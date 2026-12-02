import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { paymentManagementApi } from '../services/payment-management.api';

const KEY = ['payment-management', 'payments'];

export const usePayments = (params = {}) => useQuery({ queryKey: [...KEY, params], queryFn: () => paymentManagementApi.list(params) });

export const usePayment = (id) =>
  useQuery({ queryKey: [...KEY, id], queryFn: () => paymentManagementApi.getById(id), enabled: Boolean(id) });

export const useRefundPayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => paymentManagementApi.refund(id, payload),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: KEY });
      queryClient.invalidateQueries({ queryKey: [...KEY, id] });
    },
  });
};
