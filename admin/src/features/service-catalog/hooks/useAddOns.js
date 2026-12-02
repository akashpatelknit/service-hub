import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { serviceCatalogApi } from '../services/service-catalog.api';

const KEY = ['service-catalog', 'add-ons'];

export const useAddOns = (params = {}) =>
  useQuery({
    queryKey: [...KEY, params],
    queryFn: () => serviceCatalogApi.addOns.list(params),
  });

export const useAddOn = (id) =>
  useQuery({
    queryKey: [...KEY, id],
    queryFn: () => serviceCatalogApi.addOns.getById(id),
    enabled: !!id,
  });

export const useCreateAddOn = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: serviceCatalogApi.addOns.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useUpdateAddOn = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => serviceCatalogApi.addOns.update(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

export const useDeleteAddOn = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: serviceCatalogApi.addOns.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};
