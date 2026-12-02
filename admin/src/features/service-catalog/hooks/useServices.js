import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { serviceCatalogApi } from '../services/service-catalog.api';

const KEY = ['service-catalog', 'services'];

export const useServices = (params = {}) =>
  useQuery({
    queryKey: [...KEY, params],
    queryFn: () => serviceCatalogApi.services.list(params),
  });

export const useService = (id) =>
  useQuery({
    queryKey: [...KEY, id],
    queryFn: () => serviceCatalogApi.services.getById(id),
    enabled: !!id,
  });

export const useCreateService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: serviceCatalogApi.services.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useUpdateService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => serviceCatalogApi.services.update(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useDeleteService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: serviceCatalogApi.services.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};
