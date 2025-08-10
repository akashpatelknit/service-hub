import { apiClient } from '../client';
import { ENDPOINTS } from '../endpoints';

export const bankAccountService = {
  // Get all bank accounts (admin only)
  getAllBankAccounts: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.BANK_ACCOUNTS.ALL_BANK_ACCOUNTS, { params });
    return response.data.bankAccounts;
  },

  // Get bank account statistics (admin only)
  getBankAccountStats: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.BANK_ACCOUNTS.BANK_ACCOUNT_STATS, { params });
    return response.bankAccountStats;
  },
};
