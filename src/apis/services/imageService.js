import { apiClient } from '../client';
import { ENDPOINTS } from '../endpoints';

export const imageService = {
  // Get all bank accounts (admin only)
  uploadProductImages: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.IMAGES.UPLOAD_PRODUCT_IMAGES, { params });
    return response.data;
  },
};
