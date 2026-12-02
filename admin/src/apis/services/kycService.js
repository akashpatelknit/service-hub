import { apiClient } from '../client';
import { ENDPOINTS } from '../endpoints';

// Admin-side only — approve/reject/list/detail. KYC submission itself is vendor
// self-serve (ServiceHub-Vendor app), not something the admin dashboard does.
export const kycService = {
  getAllKycs: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.KYC.LIST, { params });
    return response.data;
  },
  getKycByVendor: async (vendorId) => {
    const response = await apiClient.get(ENDPOINTS.KYC.BY_VENDOR(vendorId));
    return response.data;
  },
  approveKyc: async (vendorId, { comments } = {}) => {
    const response = await apiClient.post(ENDPOINTS.KYC.APPROVE(vendorId), { comments });
    return response.data;
  },
  rejectKyc: async (vendorId, { reason, comments } = {}) => {
    const response = await apiClient.post(ENDPOINTS.KYC.REJECT(vendorId), { reason, comments });
    return response.data;
  },
};
