import { apiClient } from "../client";
import { ENDPOINTS } from "../endpoints";

export const vendorServiceService = {
  // Get all vendor services with filters
  getAllVendorServices: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.VENDOR_SERVICES.ALL_VENDOR_SERVICES, { params });
    return response.data;
  },

  // Get vendor service by ID
  getVendorServiceById: async (id) => {
    const response = await apiClient.get(ENDPOINTS.VENDOR_SERVICES.VENDOR_SERVICE_BY_ID(id));
    return response.data;
  },

  // Get services by vendor ID
  getServicesByVendor: async (vendorId, params = {}) => {
    const response = await apiClient.get(ENDPOINTS.VENDOR_SERVICES.SERVICES_BY_VENDOR(vendorId), { params });
    return response.data;
  },

  // Get vendor statistics
  getVendorStatistics: async (vendorId) => {
    const response = await apiClient.get(ENDPOINTS.VENDOR_SERVICES.VENDOR_STATISTICS(vendorId));
    return response.data;
  },

  // Create vendor service
  createVendorService: async (serviceData) => {
    const response = await apiClient.post(ENDPOINTS.VENDOR_SERVICES.ALL_VENDOR_SERVICES, serviceData);
    return response.data;
  },

  // Update vendor service
  updateVendorService: async ({ id, ...serviceData }) => {
    const response = await apiClient.put(ENDPOINTS.VENDOR_SERVICES.UPDATE_VENDOR_SERVICE(id), serviceData);
    return response.data;
  },

  // Delete vendor service (soft delete)
  deleteVendorService: async (id) => {
    const response = await apiClient.delete(ENDPOINTS.VENDOR_SERVICES.DELETE_VENDOR_SERVICE(id));
    return response.data;
  },

  // Restore deleted vendor service
  restoreVendorService: async (id) => {
    const response = await apiClient.put(ENDPOINTS.VENDOR_SERVICES.RESTORE_VENDOR_SERVICE(id));
    return response.data;
  },

  // Update service status (admin only)
  updateServiceStatus: async ({ id, status, rejectionReason, adminNotes }) => {
    const response = await apiClient.put(ENDPOINTS.VENDOR_SERVICES.UPDATE_SERVICE_STATUS(id), {
      status,
      rejectionReason,
      adminNotes,
    });
    return response.data;
  },

  // Toggle service availability
  toggleServiceAvailability: async ({ id, isAvailable }) => {
    const response = await apiClient.put(ENDPOINTS.VENDOR_SERVICES.TOGGLE_AVAILABILITY(id), {
      isAvailable,
    });
    return response.data;
  },

  // Update service pricing
  updateServicePricing: async ({ id, basePrice, discountPrice, currency, taxIncluded }) => {
    const response = await apiClient.put(ENDPOINTS.VENDOR_SERVICES.UPDATE_PRICING(id), {
      basePrice,
      discountPrice,
      currency,
      taxIncluded,
    });
    return response.data;
  },

  // Bulk operations
  bulkUpdateServiceStatus: async (serviceIds, status) => {
    const response = await apiClient.put(`${ENDPOINTS.VENDOR_SERVICES.ALL_VENDOR_SERVICES}/bulk-status`, {
      serviceIds,
      status,
    });
    return response.data;
  },

  // Search services
  searchVendorServices: async (searchQuery, filters = {}) => {
    const params = { search: searchQuery, ...filters };
    const response = await apiClient.get(ENDPOINTS.VENDOR_SERVICES.ALL_VENDOR_SERVICES, { params });
    return response.data;
  },

  // Get services by location
  getServicesByLocation: async (location, radius = 10, filters = {}) => {
    const params = { location, radius, ...filters };
    const response = await apiClient.get(ENDPOINTS.VENDOR_SERVICES.ALL_VENDOR_SERVICES, { params });
    return response.data;
  },

  // Get featured services
  getFeaturedServices: async (params = {}) => {
    const featuredParams = { isFeatured: true, ...params };
    const response = await apiClient.get(ENDPOINTS.VENDOR_SERVICES.ALL_VENDOR_SERVICES, { params: featuredParams });
    return response.data;
  },
};
