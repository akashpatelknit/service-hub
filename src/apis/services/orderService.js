import { apiClient } from '../client';
import { ENDPOINTS } from '../endpoints';

export const orderService = {
  // Get all orders (admin only)
  getAllOrders: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.ORDERS.ALL_ORDERS, { params });
    return response.data;
  },

  // Get vendor's own orders (my-orders)
  getMyOrders: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.ORDERS.MY_ORDERS, { params });
    return response.data;
  },

  // Get specific vendor's orders (admin only)
  getVendorOrders: async (vendorId, params = {}) => {
    const response = await apiClient.get(ENDPOINTS.ORDERS.VENDOR_ORDERS(vendorId), { params });
    return response.data;
  },

  // Get single order by ID
  getOrderById: async (orderId) => {
    const response = await apiClient.get(ENDPOINTS.ORDERS.ORDER_BY_ID(orderId));
    return response.data;
  },

  // Update order status (admin only)
  updateOrderStatus: async (orderId, orderStatusData) => {
    const response = await apiClient.put(ENDPOINTS.ORDERS.UPDATE_ORDER_STATUS(orderId), orderStatusData);
    return response.data;
  },
};
