import { apiClient } from '../client';
import { ENDPOINTS } from '../endpoints';

export const walletService = {
  // Create a new wallet
  createWallet: async (walletData) => {
    const response = await apiClient.post(ENDPOINTS.WALLETS.CREATE_WALLET, walletData);
    return response.data;
  },

  // Get my wallet (vendor auth required)
  getMyWallet: async () => {
    const response = await apiClient.get(ENDPOINTS.WALLETS.MY_WALLET);
    return response.data;
  },

  // Get wallet by ID
  getWalletById: async (walletId) => {
    const response = await apiClient.get(ENDPOINTS.WALLETS.WALLET_BY_ID(walletId));
    return response.data;
  },

  // Add money to wallet
  addMoney: async (walletId, amountData) => {
    console.log('Adding money to wallet with ID:', walletId, 'and data:', amountData);
    const response = await apiClient.post(ENDPOINTS.WALLETS.ADD_MONEY(walletId), amountData);
    return response.data;
  },

  // Deduct money from wallet
  deductMoney: async (walletId, amountData) => {
    console.log('Deducting money from wallet with ID:', walletId, 'and data:', amountData);
    const response = await apiClient.post(ENDPOINTS.WALLETS.DEDUCT_MONEY(walletId), amountData);
    return response.data;
  },

  // Get all wallets (admin only)
  getAllWallets: async (params = {}) => {
    console.log('params', params);
    const response = await apiClient.get(ENDPOINTS.WALLETS.ALL_WALLETS, { params });
    return response.data.wallets;
  },

  // Get wallet statistics (admin only)
  getWalletStats: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.WALLETS.WALLET_STATS, { params });
    return response.walletStats;
  },
};
