import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { serviceCatalogApi } from '../services/service-catalog.api';

const KEY = ['service-catalog', 'service-groups'];

export const useServiceGroups = (params = {}) =>
  useQuery({
    queryKey: [...KEY, params],
    queryFn: () => serviceCatalogApi.serviceGroups.list(params),
  });

export const useServiceGroup = (id) =>
  useQuery({
    queryKey: [...KEY, id],
    queryFn: () => serviceCatalogApi.serviceGroups.getById(id),
    enabled: !!id,
  });

export const useCreateServiceGroup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: serviceCatalogApi.serviceGroups.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useUpdateServiceGroup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => serviceCatalogApi.serviceGroups.update(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useDeleteServiceGroup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: serviceCatalogApi.serviceGroups.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};
