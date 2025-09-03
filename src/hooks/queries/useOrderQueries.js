import { orderService } from '@/apis/services/orderService';
import { useQuery } from '@tanstack/react-query';

// Get all orders (admin only)
export const useOrders = (params = {}) => {
  return useQuery({
    queryKey: ['orders', params],
    queryFn: () => orderService.getAllOrders(params),
    enabled: true,
    staleTime: 1000 * 60 * 2, // 2 minutes
    cacheTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Get vendor's own orders (my-orders)
export const useMyOrders = (params = {}) => {
  return useQuery({
    queryKey: ['my-orders', params],
    queryFn: () => orderService.getMyOrders(params),
    enabled: true,
    staleTime: 1000 * 60 * 2, // 2 minutes
    cacheTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Get specific vendor's orders (admin only)
export const useVendorOrders = (vendorId, params = {}) => {
  return useQuery({
    queryKey: ['vendor-orders', vendorId, params],
    queryFn: () => orderService.getVendorOrders(vendorId, params),
    enabled: !!vendorId,
    staleTime: 1000 * 60 * 2, // 2 minutes
    cacheTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Get single order by ID
export const useOrderById = (orderId) => {
  return useQuery({
    queryKey: ['order', orderId],
    queryFn: () => orderService.getOrderById(orderId),
    enabled: !!orderId,
    staleTime: 1000 * 60 * 1, // 1 minute (orders change frequently)
    cacheTime: 1000 * 60 * 5, // 5 minutes
  });
};
