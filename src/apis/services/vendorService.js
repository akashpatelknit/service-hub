import { apiClient } from '../client';
import { ENDPOINTS } from '../endpoints';

export const vendorService = {
  // Update vendor information (vendor auth required)
  updateVendorInformation: async (vendorData) => {
    console.log('Updating vendor information with data:', vendorData);
    const response = await apiClient.put(ENDPOINTS.VENDORS.UPDATE_VENDOR, vendorData);
    return response.data;
  },

  // Get all vendors
  getAllVendors: async (params = {}) => {
    console.log('params', params);
    const response = await apiClient.get(ENDPOINTS.VENDORS.ALL_VENDORS, { params });
    return response.data.vendors;
  },

  // Get vendor by ID
  getVendorById: async (id) => {
    const response = await apiClient.get(ENDPOINTS.VENDORS.VENDOR_BY_ID(id));
    return response.data;
  },
};
