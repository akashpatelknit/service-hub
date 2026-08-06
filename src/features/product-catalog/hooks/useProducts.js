import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productCatalogApi } from '../services/product-catalog.api';

const KEY = ['product-catalog', 'products'];

export const useProducts = (params = {}) =>
  useQuery({ queryKey: [...KEY, params], queryFn: () => productCatalogApi.products.list(params) });

export const useProduct = (id) =>
  useQuery({ queryKey: [...KEY, id], queryFn: () => productCatalogApi.products.getById(id), enabled: Boolean(id) });

export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productCatalogApi.products.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => productCatalogApi.products.update(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productCatalogApi.products.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};
