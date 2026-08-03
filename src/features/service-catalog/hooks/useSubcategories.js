import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { serviceCatalogApi } from '../services/service-catalog.api';

const KEY = ['service-catalog', 'subcategories'];

export const useSubcategories = (params = {}) =>
  useQuery({
    queryKey: [...KEY, params],
    queryFn: () => serviceCatalogApi.subcategories.list(params),
  });

export const useSubcategory = (id) =>
  useQuery({
    queryKey: [...KEY, id],
    queryFn: () => serviceCatalogApi.subcategories.getById(id),
    enabled: !!id,
  });

export const useCreateSubcategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: serviceCatalogApi.subcategories.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useUpdateSubcategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => serviceCatalogApi.subcategories.update(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useDeleteSubcategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: serviceCatalogApi.subcategories.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};
