import { apiClient } from '../client';
import { ENDPOINTS } from '../endpoints';

export const userService = {
  // Get all users
  getAllUsers: async (params = {}) => {
    console.log('params', params);
    const response = await apiClient.get(ENDPOINTS.USERS.ALL_USERS, { params });
    return response.data.users;
  },

  // Get user statistics
  getUserStats: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.USERS.USER_STATS, { params });
    return response.data.userStats;
  },

  // Get current user profile
  getCurrentUserProfile: async () => {
    const response = await apiClient.get(ENDPOINTS.USERS.CURRENT_USER_PROFILE);
    return response.data;
  },

  // Get user by ID
  getUserById: async (id) => {
    const response = await apiClient.get(ENDPOINTS.USERS.USER_BY_ID(id));
    return response.data;
  },

  // Get user public profile
  getUserPublicProfile: async (id) => {
    const response = await apiClient.get(ENDPOINTS.USERS.USER_PUBLIC_PROFILE(id));
    return response.data;
  },
};
