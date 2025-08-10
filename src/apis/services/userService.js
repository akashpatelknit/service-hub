import { apiClient } from '../client';
import { ENDPOINTS } from '../endpoints';

export const userService = {
  // Get all users
  getAllUsers: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.USERS, { params });
    return response.data.users;
  },

  // Get user by ID
  getUserById: async (id) => {
    const response = await apiClient.get(ENDPOINTS.USER_BY_ID(id));
    return response.data;
  },

  // Create user
  createUser: async (userData) => {
    const response = await apiClient.post(ENDPOINTS.USERS, userData);
    return response.data;
  },

  // Update user
  updateUser: async ({ id, ...userData }) => {
    const response = await apiClient.put(ENDPOINTS.USER_BY_ID(id), userData);
    return response.data;
  },

  // Delete user
  deleteUser: async (id) => {
    const response = await apiClient.delete(ENDPOINTS.USER_BY_ID(id));
    return response.data;
  },
};
