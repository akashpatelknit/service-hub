import { apiClient } from '@/apis/client';
import { ENDPOINTS } from '@/apis/endpoints';

const AV = ENDPOINTS.ADMIN_VENDORS;

export const vendorManagementApi = {
  list: async (params) => {
    const response = await apiClient.get(AV.LIST, { params });
    return response.data; // { items, total, page, limit, totalPages }
  },
  getById: async (id) => {
    const response = await apiClient.get(AV.BY_ID(id));
    return response.data; // { vendor, addresses, approvedServices, recentOrders }
  },
  updateStatus: async (id, { status, blockReason }) => {
    const response = await apiClient.patch(AV.UPDATE_STATUS(id), { status, blockReason });
    return response.data; // vendor
  },
};
