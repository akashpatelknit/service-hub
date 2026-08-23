import { apiClient } from '../../../apis/client';
import { ENDPOINTS } from '../../../apis/endpoints';

// Full contract: docs/features/service-catalog.md (service-hub-backend repo).
// apiClient's response interceptor already unwraps the axios response down to the
// backend envelope `{ statusCode, data, message, success }`, so every function here
// only ever destructures `.data` off of it — `response.data` below IS the envelope's
// `data` field, not axios's own `.data`.
const SC = ENDPOINTS.SERVICE_CATALOG;

// entity keys the /media/presigned-url endpoint expects — camelCase, NOT the
// hyphenated route segments (serviceGroup/addOn, not service-group/add-on).
export const MEDIA_ENTITY = {
  CATEGORY: 'category',
  SUBCATEGORY: 'subcategory',
  SERVICE_GROUP: 'serviceGroup',
  SERVICE: 'service',
  ADD_ON: 'addOn',
};

export const serviceCatalogApi = {
  categories: {
    list: async (params) => {
      const response = await apiClient.get(SC.CATEGORIES.LIST, { params });
      return response.data; // { items, total, page, limit }
    },
    getById: async (id) => {
      const response = await apiClient.get(SC.CATEGORIES.BY_ID(id));
      return response.data;
    },
    create: async (payload) => {
      const response = await apiClient.post(SC.CATEGORIES.LIST, payload);
      return response.data;
    },
    update: async (id, payload) => {
      const response = await apiClient.patch(SC.CATEGORIES.BY_ID(id), payload);
      return response.data;
    },
    remove: async (id) => {
      const response = await apiClient.delete(SC.CATEGORIES.BY_ID(id));
      return response.data;
    },
  },

  subcategories: {
    list: async (params) => {
      const response = await apiClient.get(SC.SUBCATEGORIES.LIST, { params });
      return response.data;
    },
    getById: async (id) => {
      const response = await apiClient.get(SC.SUBCATEGORIES.BY_ID(id));
      return response.data;
    },
    create: async (payload) => {
      const response = await apiClient.post(SC.SUBCATEGORIES.LIST, payload);
      return response.data;
    },
    update: async (id, payload) => {
      const response = await apiClient.patch(SC.SUBCATEGORIES.BY_ID(id), payload);
      return response.data;
    },
    remove: async (id) => {
      const response = await apiClient.delete(SC.SUBCATEGORIES.BY_ID(id));
      return response.data;
    },
  },

  serviceGroups: {
    list: async (params) => {
      const response = await apiClient.get(SC.SERVICE_GROUPS.LIST, { params });
      return response.data;
    },
    getById: async (id) => {
      const response = await apiClient.get(SC.SERVICE_GROUPS.BY_ID(id));
      return response.data;
    },
    create: async (payload) => {
      const response = await apiClient.post(SC.SERVICE_GROUPS.LIST, payload);
      return response.data;
    },
    update: async (id, payload) => {
      const response = await apiClient.patch(SC.SERVICE_GROUPS.BY_ID(id), payload);
      return response.data;
    },
    remove: async (id) => {
      const response = await apiClient.delete(SC.SERVICE_GROUPS.BY_ID(id));
      return response.data;
    },
  },

  services: {
    list: async (params) => {
      const response = await apiClient.get(SC.SERVICES.LIST, { params });
      return response.data;
    },
    getById: async (id) => {
      const response = await apiClient.get(SC.SERVICES.BY_ID(id));
      return response.data;
    },
    create: async (payload) => {
      const response = await apiClient.post(SC.SERVICES.LIST, payload);
      return response.data;
    },
    update: async (id, payload) => {
      const response = await apiClient.patch(SC.SERVICES.BY_ID(id), payload);
      return response.data;
    },
    remove: async (id) => {
      const response = await apiClient.delete(SC.SERVICES.BY_ID(id));
      return response.data;
    },
  },

  addOns: {
    list: async (params) => {
      const response = await apiClient.get(SC.ADD_ONS.LIST, { params });
      return response.data;
    },
    getById: async (id) => {
      const response = await apiClient.get(SC.ADD_ONS.BY_ID(id));
      return response.data;
    },
    create: async (payload) => {
      const response = await apiClient.post(SC.ADD_ONS.LIST, payload);
      return response.data;
    },
    update: async (id, payload) => {
      const response = await apiClient.patch(SC.ADD_ONS.BY_ID(id), payload);
      return response.data;
    },
    remove: async (id) => {
      const response = await apiClient.delete(SC.ADD_ONS.BY_ID(id));
      return response.data;
    },
  },

  vendorServices: {
    // Vendor-only: request approval to offer a catalog Category or Subcategory.
    request: async (targetType, targetId) => {
      const response = await apiClient.post(SC.VENDOR_SERVICES.REQUEST, { targetType, targetId });
      return response.data;
    },
    // Vendor-only: the caller's own requests.
    listMine: async (params) => {
      const response = await apiClient.get(SC.VENDOR_SERVICES.MINE, { params });
      return response.data;
    },
    // Admin-only: every vendor's requests.
    listAll: async (params) => {
      const response = await apiClient.get(SC.VENDOR_SERVICES.LIST, { params });
      return response.data;
    },
    // Admin-only: only valid while status === 'pending'.
    approve: async (id) => {
      const response = await apiClient.patch(SC.VENDOR_SERVICES.APPROVE(id));
      return response.data;
    },
    // Admin-only: only valid while status === 'pending'.
    reject: async (id, rejectionReason) => {
      const response = await apiClient.patch(SC.VENDOR_SERVICES.REJECT(id), { rejectionReason });
      return response.data;
    },
  },

  media: {
    // Step 1 of the presigned-upload flow — admin only.
    getPresignedUrl: async ({ entity, fileType, fileSize }) => {
      const response = await apiClient.post(SC.MEDIA.PRESIGNED_URL, { entity, fileType, fileSize });
      return response.data; // { uploadUrl, key, url, expiresIn }
    },
    // Steps 2+3: PUT the raw file to the presigned URL, then hand back { key, url } —
    // exactly the shape the catalog `image`/`images` fields expect on write.
    uploadFile: async (file, entity) => {
      const { uploadUrl, key, url } = await serviceCatalogApi.media.getPresignedUrl({
        entity,
        fileType: file.type,
        fileSize: file.size,
      });

      const uploadResponse = await fetch(uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': file.type },
        body: file,
      });

      if (!uploadResponse.ok) {
        throw new Error('Image upload failed');
      }

      return { key, url };
    },
  },
};
