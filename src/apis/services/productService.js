import apiClient from '@/apis/client';
import { ENDPOINTS } from '@/apis/endpoints';

export const productService = {
  // Get all products (admin, vendor, customer)
  getAllProducts: async (params = {}) => {
    console.log('params', params);
    const response = await apiClient.get(ENDPOINTS.PRODUCTS.ALL_PRODUCTS, { params });
    return response.data;
  },

  // Get product by ID (admin, vendor, customer)
  getProductById: async (id) => {
    const response = await apiClient.get(ENDPOINTS.PRODUCTS.PRODUCT_BY_ID(id));
    return response.data;
  },

  // Add a new product (admin only)
  addProduct: async (productData) => {
    console.log('Adding product with data:', productData);
    const response = await apiClient.post(ENDPOINTS.PRODUCTS.ADD_PRODUCT, productData);
    return response.data;
  },

  // Edit an existing product (admin only)
  editProduct: async (id, productData) => {
    console.log('Editing product with ID:', id, 'and data:', productData);
    const response = await apiClient.put(ENDPOINTS.PRODUCTS.EDIT_PRODUCT(id), productData);
    return response.data;
  },

  // Delete a product (admin only)
  deleteProduct: async (id) => {
    console.log('Deleting product with ID:', id);
    const response = await apiClient.delete(ENDPOINTS.PRODUCTS.DELETE_PRODUCT(id));
    return response.data;
  },
};
