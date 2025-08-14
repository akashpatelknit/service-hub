import { apiClient } from '../client';
import { ENDPOINTS } from '../endpoints';

export const kycService = {
  submitKYC: async (data) => {
    const response = await apiClient.post(ENDPOINTS.KYC.SUBMIT_KYC, data);
    return response.data;
  },
  getKYCStatus: async () => {
    const response = await apiClient.get(ENDPOINTS.KYC.GET_KYC_STATUS);
    return response.data;
  },
  getAllKYCs: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.KYC.GET_ALL_KYCS, { params });
    return response.data.kycApplications;
  },
  getPendingKYCs: async () => {
    const response = await apiClient.get(ENDPOINTS.KYC.GET_PENDING_KYCS);
    return response.data;
  },
  getKYCStats: async () => {
    const response = await apiClient.get(ENDPOINTS.KYC.GET_KYC_STATS);
    return response.data;
  },
  approveKYC: async (id) => {
    const response = await apiClient.patch(ENDPOINTS.KYC.APPROVE_KYC(id));
    return response.data;
  },
  rejectKYC: async (id, data) => {
    console.log('Rejecting KYC with ID:', id, 'and data:', data);
    const response = await apiClient.patch(ENDPOINTS.KYC.REJECT_KYC(id), data);
    return response.data;
  },
  markForReview: async (id) => {
    const response = await apiClient.patch(ENDPOINTS.KYC.MARK_REVIEW_KYC(id));
    return response.data;
  },
  getKYCById: async (id) => {
    const response = await apiClient.get(ENDPOINTS.KYC.GET_KYC_BY_ID(id));
    return response.data;
  },
  updatePaymentStatus: async (id, status) => {
    const response = await apiClient.patch(ENDPOINTS.KYC.UPDATE_PAYMENT_STATUS(id), { status });
    return response.data;
  },
  deleteKYC: async (id) => {
    const response = await apiClient.delete(ENDPOINTS.KYC.DELETE_KYC(id));
    return response.data;
  },
  bulkUpdateKYCStatus: async (updates) => {
    const response = await apiClient.post(ENDPOINTS.KYC.BULK_UPDATE_KYC_STATUS, updates);
    return response.data;
  },
};
