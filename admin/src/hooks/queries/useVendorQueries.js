import { useQuery } from '@tanstack/react-query';
import { vendorService } from '../../apis/services/vendorService';

export const useAllVendors = (filters = {}) => {
  return useQuery({
    queryKey: ['vendors', filters],
    queryFn: () => vendorService.getAllVendors(filters),
    enabled: true,
    // staleTime: 1000 * 60 * 5, // 5 minutes
    // cacheTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useVendorById = (id) => {
  return useQuery({
    queryKey: ['vendor', id],
    queryFn: () => vendorService.getVendorById(id),
    enabled: !!id,
  });
};
