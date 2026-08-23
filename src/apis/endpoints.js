export const ENDPOINTS = {
  // Admin dashboard authenticates only as Admin — backend also exposes the identical
  // shape under /auth/user and /auth/vendor for the other identities.
  AUTH: {
    LOGIN: '/auth/admin/login',
    LOGOUT: '/auth/admin/logout',
    REFRESH: '/auth/admin/refresh',
    ME: '/auth/admin/me',
  },

  USER: {
    INDEX: '/user/all',
    USER_STATS: '/users/stats',
    CURRENT_USER_PROFILE: '/users/profile',
    USER_BY_ID: (id) => `/users/${id}`,
    USER_PUBLIC_PROFILE: (id) => `/users/${id}/public`,
  },

  VENDORS: {
    UPDATE_VENDOR: (id) => `/vendor/${id}`,
    ALL_VENDORS: '/vendors',
    VENDOR_BY_ID: (id) => `/vendor/${id}`,
  },

  // Admin User Management — features/customer/routes/admin.routes.js on the backend,
  // mounted at /admin/users. apiClient's baseURL already includes /api/v1.
  ADMIN_USERS: {
    LIST: '/admin/users',
    BY_ID: (id) => `/admin/users/${id}`,
    BLOCK: (id) => `/admin/users/${id}/block`,
    DEACTIVATE: (id) => `/admin/users/${id}/deactivate`,
  },

  // Admin Vendor Management — features/vendor-management/routes/admin.routes.js on
  // the backend, mounted at /admin/vendors.
  ADMIN_VENDORS: {
    LIST: '/admin/vendors',
    BY_ID: (id) => `/admin/vendors/${id}`,
    UPDATE_STATUS: (id) => `/admin/vendors/${id}/status`,
  },

  CATEGORIES: {
    ALL_CATEGORIES: '/categories',
    CATEGORY_BY_ID: (id) => `/categories/${id}`,

    CREATE_CATEGORY: '/categories',
    UPDATE_CATEGORY: (id) => `/categories/${id}`,
    DELETE_CATEGORY: (id) => `/categories/${id}`,
  },

  SERVICE_TEMPLATES: {
    ALL_TEMPLATES: '/service-templates',
    TEMPLATE_BY_ID: (id) => `/service-templates/${id}`,
    CREATE_TEMPLATE: '/service-templates',
    UPDATE_TEMPLATE: (id) => `/service-templates/${id}`,
    DELETE_TEMPLATE: (id) => `/service-templates/${id}`,

    // Service Requests
    ALL_SERVICES: '/services',
    GET_SERVICE_BY_ID: (id) => `/services/${id}`,
    GET_ALL_SERVICE_REQUESTS: '/services/request',
    GET_SERVICE_REQUEST_BY_ID: (id) => `/services/request/${id}`,
    GET_SERVICE_REQUEST_BY_VENDOR: (vendorId) => `/services/request/${vendorId}`,
    UPDATE_SERVICE_REQUEST_STATUS: (requestId) => `/services/request/${requestId}`,
    DELETE_SERVICE_REQUEST: (id) => `/services/request/${id}`,
  },

  // Admin KYC Review — features/auth/routes/admin.routes.js on the backend, mounted at
  // /admin/kyc. KYC itself is vendor self-serve only (5-step flow); admin only ever
  // reads and approves/rejects here, never creates or edits KYC data directly.
  KYC: {
    LIST: '/admin/kyc',
    BY_VENDOR: (vendorId) => `/admin/kyc/${vendorId}`,
    APPROVE: (vendorId) => `/admin/kyc/${vendorId}/approve`,
    REJECT: (vendorId) => `/admin/kyc/${vendorId}/reject`,
  },

  VENDOR_SERVICES: {
    ALL_VENDOR_SERVICES: '/services',
    VENDOR_SERVICE_BY_ID: (id) => `/services/${id}`,
    SERVICES_BY_VENDOR: (vendorId) => `/services/vendor/${vendorId}`,
    VENDOR_STATISTICS: (vendorId) => `/services/vendor/${vendorId}/statistics`,
    UPDATE_VENDOR_SERVICE: (id) => `/services/${id}`,
    DELETE_VENDOR_SERVICE: (id) => `/services/${id}`,
    RESTORE_VENDOR_SERVICE: (id) => `/services/${id}/restore`,
    UPDATE_SERVICE_STATUS: (id) => `/services/${id}/status`,
    TOGGLE_AVAILABILITY: (id) => `/services/${id}/availability`,
    UPDATE_PRICING: (id) => `/services/${id}/pricing`,
  },

  // service-catalog feature module — see docs/features/service-catalog.md for the full
  // contract. Mounted at /api/v1/service-catalog on the backend; apiClient's baseURL
  // already includes /api/v1, so paths below start at /service-catalog.
  SERVICE_CATALOG: {
    CATEGORIES: {
      LIST: '/service-catalog/categories',
      BY_ID: (id) => `/service-catalog/categories/${id}`,
    },
    SUBCATEGORIES: {
      LIST: '/service-catalog/subcategories',
      BY_ID: (id) => `/service-catalog/subcategories/${id}`,
    },
    SERVICE_GROUPS: {
      LIST: '/service-catalog/service-groups',
      BY_ID: (id) => `/service-catalog/service-groups/${id}`,
    },
    SERVICES: {
      LIST: '/service-catalog/services',
      BY_ID: (id) => `/service-catalog/services/${id}`,
    },
    ADD_ONS: {
      LIST: '/service-catalog/add-ons',
      BY_ID: (id) => `/service-catalog/add-ons/${id}`,
    },
    VENDOR_SERVICES: {
      LIST: '/service-catalog/vendor-services',
      REQUEST: '/service-catalog/vendor-services',
      MINE: '/service-catalog/vendor-services/me',
      APPROVE: (id) => `/service-catalog/vendor-services/${id}/approve`,
      REJECT: (id) => `/service-catalog/vendor-services/${id}/reject`,
    },
    MEDIA: {
      PRESIGNED_URL: '/service-catalog/media/presigned-url',
    },
  },

  WALLETS: {
    CREATE_WALLET: '/wallets',
    MY_WALLET: '/my-wallet',
    WALLET_BY_ID: (id) => `/wallets/${id}`,
    ADD_MONEY: (id) => `/wallets/${id}/add-money`,
    DEDUCT_MONEY: (id) => `/wallets/${id}/deduct-money`,
    ALL_WALLETS: '/wallets/all',
    WALLET_STATS: '/wallets/stats',
    FREEZE_AMOUNT: (id) => `/wallets/freeze-amount`,
    RELEASE_AMOUNT: (id) => `/wallets/release-amount`,
  },

  BANK_ACCOUNTS: {
    ALL_BANK_ACCOUNTS: '/bank-account/all',
    BANK_ACCOUNT_STATS: '/bank-account/stats',
  },

  TRANSACTION: {
    INDEX: 'transactions',
    VENDOR: (id) => `/transactions/vendor/${id}`,
    USER: (id) => `/transactions/vendor/${id}`,
  },

  // product-catalog feature module — features/product-catalog on the backend, mounted
  // at /api/v1/products. Replaces the old dead PRODUCTS block (those routes were never
  // actually mounted server-side — see the product-management frontend feature).
  // /products/categories MUST stay ahead of /products/:productId server-side, so keep
  // referencing PRODUCT_CATALOG.CATEGORIES rather than hand-building paths here.
  PRODUCT_CATALOG: {
    CATEGORIES: {
      LIST: '/products/categories',
      BY_ID: (id) => `/products/categories/${id}`,
    },
    PRODUCTS: {
      LIST: '/products',
      BY_ID: (id) => `/products/${id}`,
    },
  },

  ORDERS: {
    ALL_ORDERS: '/orders',
    MY_ORDERS: '/orders/my-orders',
    VENDOR_ORDERS: (vendorId) => `/orders/vendor/${vendorId}`,
    ORDER_BY_ID: (orderId) => `/orders/${orderId}`,
    UPDATE_ORDER_STATUS: (orderId) => `/orders/${orderId}`,
  },

  // ServiceOrder + ProductOrder (shared CustomerOrder base, Mongoose discriminators) —
  // features/cart/routes/adminOrder.routes.js + features/service-booking on the
  // backend. LIST/BY_ID/UPDATE_STATUS are cross-type (filter with ?type=service|product);
  // ASSIGN_VENDOR is service-orders-only.
  ADMIN_ORDERS: {
    LIST: '/admin/orders',
    BY_ID: (id) => `/admin/orders/${id}`,
    UPDATE_STATUS: (id) => `/admin/orders/${id}/status`,
    ASSIGN_VENDOR: (id) => `/admin/service-orders/${id}/assign-vendor`,
    VENDOR_CANDIDATES: (id) => `/admin/service-orders/${id}/vendor-candidates`,
  },

  // Payment — features/cart/routes/adminPayment.routes.js on the backend (lives in
  // cart, not features/payment, since resolving "which customer/orders" for a payment
  // needs order+user knowledge that the payment module deliberately doesn't have).
  // REFUND calls the real Razorpay refund API server-side, not just a status flip.
  ADMIN_PAYMENTS: {
    LIST: '/admin/payments',
    BY_ID: (id) => `/admin/payments/${id}`,
    REFUND: (id) => `/admin/payments/${id}/refund`,
  },

  TRANSACTIONS: {
    ALL_TRANSACTIONS: '/transactions',
    VENDOR_TRANSACTIONS: (vendorId) => `/transactions/vendor/${vendorId}`,
    USER_TRANSACTIONS: (userId) => `/transactions/user/${userId}`,
  },

  IMAGES: {
    UPLOAD_MULTIPLE: '/images/upload/multiple',
    UPLOAD_SINGLE: '/images/upload/single',
    UPLOAD_PRODUCT_IMAGES: (productId) => `/products/${productId}/images`,
    GET_PRESINED_URL: `/images/signed-url`,
  },

  BANNER: {
    INDEX: '/banner',
    DELETE: (id) => `/banner/${id}`,
    UPDATE: (id) => `/banner/${id}`,
    CREATE: '/banner',
  },

  BOOKINGS: {
    // Core
    BOOK_SERVICE: '/bookings/service/book',
    ACCEPT_SERVICE: (bookingId) => `/bookings/accept-service/${bookingId}`,
    CANCEL_BOOKING: (bookingId) => `/bookings/cancel/${bookingId}`,

    // Status
    GET_STATUS: (bookingId) => `/bookings/status/${bookingId}`,
    UPDATE_STATUS: (bookingId) => `/bookings/status/${bookingId}`,

    // Admin Views
    INDEX: '/bookings/all',
    ACTIVE_BOOKINGS: '/bookings/active',

    // Vendor Views
    VENDOR_ALL: '/bookings/vendor',
    VENDOR_ACTIVE: '/bookings/vendor/active',
    VENDOR_BY_ID: (vendorId) => `/bookings/vendor/${vendorId}`,

    // User Views
    USER_ACTIVE: '/bookings/user/active',
    USER_BY_ID: (userId) => `/bookings/user/${userId}`,

    // Add-ons
    ADD_ADDON: '/bookings/addons',
    REMOVE_ADDON: '/bookings/addons/remove',
  },

  COUPON: {
    INDEX: '/coupons/all',
    ASSIGN_ITEMS: `/coupons/assign`,
    UPDATE: '/coupons',
    DELETE: (id) => `/coupons/${id}`,
  },

  NOTIFICATION: {
    INDEX: 'notification',
    MARK_AS_READ: (id) => `/notification/${id}/read`,
    MARK_ALL_READ: () => `/notification/read-all`,
    DELETE: (id) => `/notification/${id}`,
    COUNT: () => `/notification/count`,
  },

  DASHBOARD: {
    KPIS: '/dashboard/kpis',
  },

  // Admin dashboard (home page, "/") — features/dashboard on the backend, mounted at
  // /admin/dashboard. Distinct from the legacy DASHBOARD.KPIS block above, which hits
  // a dead, never-mounted endpoint.
  ADMIN_DASHBOARD: {
    SUMMARY: '/admin/dashboard/summary',
    REVENUE_TREND: '/admin/dashboard/revenue-trend',
    CATEGORY_PERFORMANCE: '/admin/dashboard/category-performance',
    ACTION_NEEDED: '/admin/dashboard/action-needed',
    RECENT_ACTIVITY: '/admin/dashboard/recent-activity',
  },

  OPTIONS: {
    VENDORS: '/options/vendors',
    USERS: '/options/users',
    CATEGORIES: '/options/categories',
    SUB_CATEGORIES: (id) => `/options/subcategories/${id}`,
    SERVICES: '/options/services',
    PRODUCT: `/options/products`,
  },

  MEMBERSHIP: {
    INDEX: '/memberships/all',
    PLANS: '/memberships/plans',
    CREATE_PLAN: '/memberships/plans', // POST
    UPDATE_PLAN: (id = ':id') => `/memberships/plans/${id}`, // PUT
    DELETE_PLAN: (id = ':id') => `/memberships/plans/${id}`, // DELETE
  },

  ADDON: {
    BASE: '/addon',
    CREATE: '/addon', // POST
    INDEX: '/addon/all', // GET
    ASSIGN_TO_TEMPLATE: '/addon/assign', // POST
    BY_TEMPLATE: (templateId = ':id') => `/addon/template/${templateId}`, // GET
    BY_ID: (id = ':id') => `/addon/${id}`, // GET
    UPDATE: (id = ':id') => `/addon/${id}`, // PUT
    SOFT_DELETE: (id = ':id') => `/addon/${id}`, // DELETE (soft delete)
    HARD_DELETE: (id = ':id') => `/addon/${id}/hard`, // DELETE (hard delete)
    UPLOAD: '/excel-upload/addons', // POST
  },

  SETTINGS: {
    INDEX: `/settings`,
  },

  WITHDRAWALS: {
    INDEX: '/withdrawal/request',
    BY_ID: (id) => `/withdrawal/${id}`,
    REJECT: (id) => `/withdrawal/admin/reject/${id}`,
    APPROVE: (id) => `/withdrawal/admin/approve/${id}`,
  },

  ADMIN: {
    INDEX: '/admin',
    CREATE: '/admin/sub-admin',
    ME: '/admin/me',
    BY_ID: (id) => `/admin/${id}`,
    UPDATE: (id) => `/admin/${id}`,
    UPDATE_PERMISSIONS: (id) => `/admin/${id}/permissions`,
    UPDATE_LOCATIONS: (id) => `/admin/${id}/locations`,
    CHANGE_PASSWORD: (id) => `/admin/${id}/password`,
    TOGGLE_BLOCK: (id) => `/admin/${id}/block`,
    DELETE: (id) => `/admin/${id}`,

    VENDOR: {
      VENDOR_MANAGEMENT: (id) => `/vendor/vendor-management/${id}`,
    },
  },

  RATING: {
    RATINGS: (id) => `/rating/${id}`,
    VENDOR_RATINGS: (vendorId) => `/rating/vendor/${vendorId}`,
  },

  CALCULATOR: {
    ALL_CALCULATOR_LEADS: '/calculator/leads',
    CALCULATOR_LEAD_BY_ID: (id) => `/calculator/leads/${id}`,
    UPDATE_CALCULATOR_LEAD: (id) => `/calculator/leads/${id}`,
  },
};
