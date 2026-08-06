import { apiClient } from '../../../apis/client';
import { ENDPOINTS } from '../../../apis/endpoints';

// apiClient's response interceptor already unwraps the axios response down to the
// backend envelope `{ statusCode, data, message, success }` — see service-catalog.api.js
// for the same convention. Every function here only ever destructures `.data` off it.
const AU = ENDPOINTS.ADMIN_USERS;

export const customerManagementApi = {
  list: async (params) => {
    const response = await apiClient.get(AU.LIST, { params });
    return response.data; // { items, total, page, limit, totalPages }
  },
  getById: async (id) => {
    const response = await apiClient.get(AU.BY_ID(id));
    return response.data; // { user, addresses }
  },
  setBlocked: async (id, isBlocked) => {
    const response = await apiClient.patch(AU.BLOCK(id), { isBlocked });
    return response.data; // user
  },
  setActive: async (id, isActive) => {
    const response = await apiClient.patch(AU.DEACTIVATE(id), { isActive });
    return response.data; // user
  },
};
