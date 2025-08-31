import apiClient from '@/apis/client';
import { ENDPOINTS } from '@/apis/endpoints';

export const transactionService = {
  // Get all transactions
  getTransactions: async (params = {}) => {
    console.log('params', params);
    const response = await apiClient.get(ENDPOINTS.TRANSACTION.INDEX, { params });
    return response.data;
  },

  // Get transactions for a specific vendor
  getVendorTransactions: async (vendorId) => {
    const response = await apiClient.get(ENDPOINTS.TRANSACTION.VENDOR(vendorId));
    return response.data;
  },

  // Get transactions for a specific user
  getUserTransactions: async (userId) => {
    const response = await apiClient.get(ENDPOINTS.TRANSACTION.USER(userId));
    return response.data;
  },
};
