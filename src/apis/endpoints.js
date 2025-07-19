export const ENDPOINTS = {
  USERS: '/users',
  USER_BY_ID: (id) => `/users/${id}`,
  PRODUCTS: '/products',
  PRODUCT_BY_ID: (id) => `/products/${id}`,
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
  },

  CATEGORIES: {
    ALL_CATEGORIES: '/categories',
    CATEGORY_BY_ID: (id) => `/categories/${id}`,

    CREATE_CATEGORY: '/categories',
    UPDATE_CATEGORY: (id) => `/categories/${id}`,
    DELETE_CATEGORY: (id) => `/categories/${id}`,
  },

  SERVICE_TEMPLATES: {
    ALL_TEMPLATES: '/services',
    TEMPLATE_BY_ID: (id) => `/service-templates/${id}`,
    CREATE_TEMPLATE: '/services',
    UPDATE_TEMPLATE: (id) => `/service-templates/${id}`,
    DELETE_TEMPLATE: (id) => `/service-templates/${id}`,
    GET_ALL_SERVICE_REQUESTS: '/services/request',
    GET_SERVICE_REQUEST_BY_VENDOR: (vendorId) => `/services/request/${vendorId}`,
  },

  KYC: {
    SUBMIT_KYC: '/vendor-kyc',
    GET_KYC_STATUS: '/vendor-kyc/status',
    GET_ALL_KYCS: '/vendor-kyc',
    GET_PENDING_KYCS: '/vendor-kyc/pending',
    GET_KYC_STATS: '/vendor-kyc/stats',
    APPROVE_KYC: (id) => `/vendor-kyc/${id}/approve`,
    REJECT_KYC: (id) => `/vendor-kyc/${id}/reject`,
    MARK_REVIEW_KYC: (id) => `/vendor-kyc/${id}/review`,
    GET_KYC_BY_ID: (id) => `/vendor-kyc/${id}`,
    UPDATE_PAYMENT_STATUS: (id) => `/vendor-kyc/${id}/payment`,
    DELETE_KYC: (id) => `/vendor-kyc/${id}`,
    BULK_UPDATE_KYC_STATUS: '/vendor-kyc/bulk-update',
  },
};
