import { apiClient } from '@/apis/client';
import { ENDPOINTS } from '@/apis/endpoints';

const AO = ENDPOINTS.ADMIN_ORDERS;

export const orderManagementApi = {
  list: async (params) => {
    const response = await apiClient.get(AO.LIST, { params });
    return response.data;
  },
  getById: async (id) => {
    const response = await apiClient.get(AO.BY_ID(id));
    return response.data;
  },
  updateStatus: async (id, status) => {
    const response = await apiClient.patch(AO.UPDATE_STATUS(id), { status });
    return response.data;
  },
  assignVendor: async (id, vendorId) => {
    const response = await apiClient.post(AO.ASSIGN_VENDOR(id), { vendorId });
    return response.data;
  },
  getVendorCandidates: async (id) => {
    const response = await apiClient.get(AO.VENDOR_CANDIDATES(id));
    return response.data; // { reasonCode, candidates }
  },
};
