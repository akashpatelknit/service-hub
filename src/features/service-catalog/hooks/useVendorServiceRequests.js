import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { serviceCatalogApi } from '../services/service-catalog.api';

const KEY = ['service-catalog', 'vendor-services'];

// Admin: every vendor's requests, optionally filtered by status.
export const useVendorServiceRequests = (params = {}) =>
  useQuery({
    queryKey: [...KEY, 'all', params],
    queryFn: () => serviceCatalogApi.vendorServices.listAll(params),
  });

// Vendor: the caller's own requests, optionally filtered by status.
export const useMyVendorServiceRequests = (params = {}) =>
  useQuery({
    queryKey: [...KEY, 'mine', params],
    queryFn: () => serviceCatalogApi.vendorServices.listMine(params),
  });

// Vendor: request approval to offer a catalog Category or Subcategory. Re-requesting
// after a rejection resets it back to pending — same call either way.
export const useRequestVendorService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ targetType, targetId }) => serviceCatalogApi.vendorServices.request(targetType, targetId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

// Admin: only valid while status === 'pending'.
export const useApproveVendorServiceRequest = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => serviceCatalogApi.vendorServices.approve(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};

// Admin: only valid while status === 'pending'.
export const useRejectVendorServiceRequest = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, rejectionReason }) => serviceCatalogApi.vendorServices.reject(id, rejectionReason),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
};
