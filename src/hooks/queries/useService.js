import { useQuery } from '@tanstack/react-query';
import { vendorServiceService } from '../../apis/services/vendorServiceService';

export const useGetAllVendorServices = (filters = {}) => {
  return useQuery({
    queryKey: ['vendorServices', filters],
    queryFn: () => vendorServiceService.getAllVendorServices(filters),
    enabled: true,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Get vendor service by ID
export const useGetVendorServiceById = (id) => {
  return useQuery({
    queryKey: ['vendorService', id],
    queryFn: () => vendorServiceService.getVendorServiceById(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

// Get services by vendor ID
export const useGetServicesByVendor = (vendorId, filters = {}) => {
  return useQuery({
    queryKey: ['vendorServices', 'byVendor', vendorId, filters],
    queryFn: () => vendorServiceService.getServicesByVendor(vendorId, filters),
    enabled: !!vendorId,
    staleTime: 5 * 60 * 1000,
  });
};

// Get vendor statistics
export const useGetVendorStatistics = (vendorId) => {
  return useQuery({
    queryKey: ['vendorStatistics', vendorId],
    queryFn: () => vendorServiceService.getVendorStatistics(vendorId),
    enabled: !!vendorId,
    staleTime: 15 * 60 * 1000, // 15 minutes
  });
};

// Search vendor services
export const useSearchVendorServices = (searchQuery, filters = {}) => {
  return useQuery({
    queryKey: ['vendorServices', 'search', searchQuery, filters],
    queryFn: () => vendorServiceService.searchVendorServices(searchQuery, filters),
    enabled: !!searchQuery && searchQuery.length > 2,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

// Get services by location
export const useGetServicesByLocation = (location, radius = 10, filters = {}) => {
  return useQuery({
    queryKey: ['vendorServices', 'byLocation', location, radius, filters],
    queryFn: () => vendorServiceService.getServicesByLocation(location, radius, filters),
    enabled: !!location,
    staleTime: 5 * 60 * 1000,
  });
};

// Get featured services
export const useGetFeaturedServices = (filters = {}) => {
  return useQuery({
    queryKey: ['vendorServices', 'featured', filters],
    queryFn: () => vendorServiceService.getFeaturedServices(filters),
    enabled: true,
    staleTime: 10 * 60 * 1000,
  });
};

// Get services with pagination (infinite query)
export const useGetVendorServicesInfinite = (filters = {}) => {
  return useInfiniteQuery({
    queryKey: ['vendorServices', 'infinite', filters],
    queryFn: ({ pageParam = 1 }) => vendorServiceService.getAllVendorServices({ ...filters, page: pageParam }),
    getNextPageParam: (lastPage) => {
      const { pagination } = lastPage.data;
      return pagination.hasNextPage ? pagination.currentPage + 1 : undefined;
    },
    enabled: true,
    staleTime: 5 * 60 * 1000,
  });
};

// Get vendor's own services (for vendor dashboard)
export const useGetMyServices = (filters = {}) => {
  return useQuery({
    queryKey: ['myServices', filters],
    queryFn: () =>
      vendorServiceService.getAllVendorServices({
        ...filters,
        vendor: 'me', // Assuming backend handles this
      }),
    enabled: true,
    staleTime: 3 * 60 * 1000,
  });
};

// Get services by status
export const useGetServicesByStatus = (status, filters = {}) => {
  return useQuery({
    queryKey: ['vendorServices', 'byStatus', status, filters],
    queryFn: () =>
      vendorServiceService.getAllVendorServices({
        ...filters,
        status,
      }),
    enabled: !!status,
    staleTime: 5 * 60 * 1000,
  });
};

// Get services needing approval (admin)
export const useGetPendingServices = (filters = {}) => {
  return useQuery({
    queryKey: ['vendorServices', 'pending', filters],
    queryFn: () =>
      vendorServiceService.getAllVendorServices({
        ...filters,
        status: 'pending',
      }),
    enabled: true,
    staleTime: 2 * 60 * 1000, // More frequent updates for pending items
  });
};
