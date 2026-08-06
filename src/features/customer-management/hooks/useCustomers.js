import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { customerManagementApi } from '../services/customer-management.api';

const KEY = ['customer-management', 'customers'];

export const useCustomers = (params = {}) =>
  useQuery({
    queryKey: [...KEY, params],
    queryFn: () => customerManagementApi.list(params),
  });

export const useCustomer = (id) =>
  useQuery({
    queryKey: [...KEY, id],
    queryFn: () => customerManagementApi.getById(id),
    enabled: !!id,
  });

export const useBlockCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isBlocked }) => customerManagementApi.setBlocked(id, isBlocked),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useDeactivateCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isActive }) => customerManagementApi.setActive(id, isActive),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};
