import { apiClient } from '../client';
import { ENDPOINTS } from '../endpoints';

export const serviceTemplateService = {
  createServiceTemplate: async (templateData) => {
    const response = await apiClient.post(ENDPOINTS.SERVICE_TEMPLATES.CREATE_TEMPLATE, templateData);
    return response.data;
  },
  updateServiceTemplate: async (id, templateData) => {
    const response = await apiClient.put(ENDPOINTS.SERVICE_TEMPLATES.UPDATE_TEMPLATE(id), templateData);
    return response.data;
  },
  deleteServiceTemplate: async (id) => {
    const response = await apiClient.delete(ENDPOINTS.SERVICE_TEMPLATES.DELETE_TEMPLATE(id));
    return response.data;
  },
  getAllServiceTemplates: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.SERVICE_TEMPLATES.ALL_TEMPLATES, { params });
    return response.data;
  },
  getServiceTemplateById: async (id) => {
    const response = await apiClient.get(ENDPOINTS.SERVICE_TEMPLATES.TEMPLATE_BY_ID(id));
    return response.data;
  },

  // Service Requests

  getAllServices: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.SERVICE_TEMPLATES.ALL_SERVICES, { params });
    return response.data;
  },
  getServiceRequestByVendor: async (vendorId, params = {}) => {
    const response = await apiClient.get(ENDPOINTS.SERVICE_TEMPLATES.GET_SERVICE_REQUEST_BY_VENDOR, {
      params: { ...params, vendorId },
    });
    return response.data;
  },

  getVendorServiceById: async (id) => {
    const response = await apiClient.get(ENDPOINTS.SERVICE_TEMPLATES.TEMPLATE_BY_ID(id));
    return response.data;
  },
  getServiceRequestById: async (id) => {
    const response = await apiClient.get(ENDPOINTS.SERVICE_TEMPLATES.GET_SERVICE_REQUEST_BY_ID(id));
    return response.data;
  },
  getAllServiceRequest: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.SERVICE_TEMPLATES.GET_ALL_SERVICE_REQUESTS, { params });
    return response.data;
  },
  updateServiceRequestStatus: async (requestId, status) => {
    const response = await apiClient.put(ENDPOINTS.SERVICE_TEMPLATES.UPDATE_SERVICE_REQUEST_STATUS(requestId), {
      status,
    });
    return response.data;
  },
  deleteServiceRequest: async (id) => {
    const response = await apiClient.delete(ENDPOINTS.SERVICE_TEMPLATES.DELETE_SERVICE_REQUEST(id));
    return response.data;
  },
};
