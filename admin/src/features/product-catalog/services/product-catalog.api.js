import { apiClient } from '@/apis/client';
import { ENDPOINTS } from '@/apis/endpoints';
import { serviceCatalogApi } from '@/features/service-catalog/services/service-catalog.api';

// apiClient's response interceptor already unwraps the axios response down to the
// backend envelope `{ statusCode, data, message, success }`, so every function here
// only ever destructures `.data` off of it — `response.data` below IS the envelope's
// `data` field, not axios's own `.data`.
const PC = ENDPOINTS.PRODUCT_CATALOG;

export const productCatalogApi = {
  categories: {
    list: async (params) => {
      const response = await apiClient.get(PC.CATEGORIES.LIST, { params });
      return response.data;
    },
    getById: async (id) => {
      const response = await apiClient.get(PC.CATEGORIES.BY_ID(id));
      return response.data;
    },
    create: async (payload) => {
      const response = await apiClient.post(PC.CATEGORIES.LIST, payload);
      return response.data;
    },
    update: async (id, payload) => {
      const response = await apiClient.patch(PC.CATEGORIES.BY_ID(id), payload);
      return response.data;
    },
    remove: async (id) => {
      const response = await apiClient.delete(PC.CATEGORIES.BY_ID(id));
      return response.data;
    },
  },

  products: {
    list: async (params) => {
      const response = await apiClient.get(PC.PRODUCTS.LIST, { params });
      return response.data;
    },
    getById: async (id) => {
      const response = await apiClient.get(PC.PRODUCTS.BY_ID(id));
      return response.data;
    },
    create: async (payload) => {
      const response = await apiClient.post(PC.PRODUCTS.LIST, payload);
      return response.data;
    },
    update: async (id, payload) => {
      const response = await apiClient.patch(PC.PRODUCTS.BY_ID(id), payload);
      return response.data;
    },
    remove: async (id) => {
      const response = await apiClient.delete(PC.PRODUCTS.BY_ID(id));
      return response.data;
    },
  },

  // Reuses service-catalog's presigned-upload mechanism rather than duplicating it —
  // the backend's CATALOG_MEDIA_FOLDERS map already has 'product'/'productCategory'
  // entries pointing at their own R2 folders.
  media: serviceCatalogApi.media,
};
