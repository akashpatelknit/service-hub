import { apiClient } from '@/apis/client';
import { ENDPOINTS } from '@/apis/endpoints';

const AP = ENDPOINTS.ADMIN_PAYMENTS;

export const paymentManagementApi = {
  list: async (params) => {
    const response = await apiClient.get(AP.LIST, { params });
    return response.data;
  },
  getById: async (id) => {
    const response = await apiClient.get(AP.BY_ID(id));
    return response.data;
  },
  // Hits the real backend refund flow (server calls Razorpay's refund API) — never
  // treat a resolved promise here as anything less than a genuine gateway refund.
  refund: async (id, payload) => {
    const response = await apiClient.post(AP.REFUND(id), payload);
    return response.data;
  },
};
