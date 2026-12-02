import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { serviceCatalogApi } from '../services/service-catalog.api';

const KEY = ['service-catalog', 'categories'];

export const useCategories = (params = {}) =>
  useQuery({
    queryKey: [...KEY, params],
    queryFn: () => serviceCatalogApi.categories.list(params),
  });

export const useCategory = (id) =>
  useQuery({
    queryKey: [...KEY, id],
    queryFn: () => serviceCatalogApi.categories.getById(id),
    enabled: !!id,
  });

export const useCreateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: serviceCatalogApi.categories.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => serviceCatalogApi.categories.update(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: serviceCatalogApi.categories.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};
