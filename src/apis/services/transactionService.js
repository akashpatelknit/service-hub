import { apiClient } from '../client';
import { ENDPOINTS } from '../endpoints';

export const transactionService = {
  // Get all transactions (admin only)
  getAllTransactions: async (params = {}) => {
    console.log('params', params);
    const response = await apiClient.get(ENDPOINTS.TRANSACTIONS.ALL_TRANSACTIONS, { params });
    return response.transactions;
  },

  // Get transactions for a specific vendor (admin, vendor)
  getVendorTransactions: async (vendorId) => {
    const response = await apiClient.get(ENDPOINTS.TRANSACTIONS.VENDOR_TRANSACTIONS(vendorId));
    return response.transactions;
  },

  // Get transactions for a specific user (admin, customer)
  getUserTransactions: async (userId) => {
    const response = await apiClient.get(ENDPOINTS.TRANSACTIONS.USER_TRANSACTIONS(userId));
    return response.transactions;
  },
};
