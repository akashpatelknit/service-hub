import { apiClient } from '../client';
import { ENDPOINTS } from '../endpoints';

export const categoryService = {
  // Get all categories
  getAllCategories: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.CATEGORIES.ALL_CATEGORIES, { params });
    return response.data;
  },

  // Get category by ID
  getCategoryById: async (id) => {
    const response = await apiClient.get(ENDPOINTS.CATEGORIES.CATEGORY_BY_ID(id));
    return response.data;
  },

  // Create a new category
  createCategory: async (categoryData) => {
    const response = await apiClient.post(ENDPOINTS.CATEGORIES.CREATE_CATEGORY, categoryData);
    return response.data;
  },

  // Update an existing category
  updateCategory: async (id, categoryData) => {
    console.log('Updating category with ID:', id, 'and data:', categoryData);
    const response = await apiClient.put(ENDPOINTS.CATEGORIES.UPDATE_CATEGORY(id), categoryData);
    return response.data;
  },

  // Delete a category
  deleteCategory: async (id) => {
    const response = await apiClient.delete(ENDPOINTS.CATEGORIES.DELETE_CATEGORY(id));
    return response.data;
  },
};
