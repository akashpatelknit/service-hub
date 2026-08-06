import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productCatalogApi } from '../services/product-catalog.api';

const KEY = ['product-catalog', 'categories'];

export const useProductCategories = (params = {}) =>
  useQuery({ queryKey: [...KEY, params], queryFn: () => productCatalogApi.categories.list(params) });

export const useProductCategory = (id) =>
  useQuery({ queryKey: [...KEY, id], queryFn: () => productCatalogApi.categories.getById(id), enabled: Boolean(id) });

export const useCreateProductCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productCatalogApi.categories.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useUpdateProductCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => productCatalogApi.categories.update(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useDeleteProductCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productCatalogApi.categories.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};
