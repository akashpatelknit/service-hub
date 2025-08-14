// src/constants/navigation.js

export const navigationItems = [
  // Dashboard
  {
    key: 'dashboard',
    label: 'Dashboard',
    to: '/',
    icon: 'DashboardOutlined',
  },

  // Vendor Management
  {
    key: 'vendor-management',
    label: 'Vendor Management',
    icon: 'ShopOutlined',
    children: [
      {
        key: 'kyc-requests',
        label: 'KYC Requests',
        to: '/kyc',
        icon: 'SafetyOutlined',
      },
      {
        key: 'all-vendors',
        label: 'All Vendors',
        to: '/vendors',
        icon: 'TeamOutlined',
      },
      // {
      //   key: 'vendor-verification',
      //   label: 'Verification',
      //   to: '/vendors/verification',
      //   icon: 'CheckCircleOutlined',
      // },
    ],
  },

  // Booking Management
  {
    key: 'booking-management',
    label: 'Booking Management',
    icon: 'ShoppingCartOutlined',
    children: [
      {
        key: 'active-bookings',
        label: 'Active Bookings',
        to: '/bookings/active',
        icon: 'ClockCircleOutlined',
      },
      {
        key: 'ongoing-bookings',
        label: 'Ongoing',
        to: '/bookings/ongoing',
        icon: 'ExclamationCircleOutlined',
      },
      {
        key: 'completed-bookings',
        label: 'Completed',
        to: '/bookings/completed',
        icon: 'CheckCircleOutlined',
      },
      {
        key: 'cancelled-bookings',
        label: 'Cancelled',
        to: '/bookings/cancelled',
        icon: 'ExclamationCircleOutlined',
      },
      {
        key: 'service-bookings',
        label: 'All Bookings',
        to: '/servicebookings',
        icon: 'ToolOutlined',
      },
    ],
  },

  // Financial Management
  {
    key: 'financial-management',
    label: 'Financial Management',
    icon: 'WalletOutlined',
    children: [
      // Wallet Management
      {
        key: 'all-wallets',
        label: 'All Wallets',
        to: '/wallets',
        icon: 'WalletOutlined',
      },
      {
        key: 'user-wallets',
        label: 'User Wallets',
        to: '/wallets/users',
        icon: 'UserOutlined',
      },
      {
        key: 'vendor-wallets',
        label: 'Vendor Wallets',
        to: '/wallets/vendors',
        icon: 'ShopOutlined',
      },
      {
        key: 'admin-wallets',
        label: 'Admin Wallets',
        to: '/wallets/admins',
        icon: 'CrownOutlined',
      },
      {
        key: 'frozen-wallets',
        label: 'Frozen Wallets',
        to: '/wallets/frozen',
        icon: 'StopOutlined',
      },

      // Bank Account Management
      {
        key: 'all-bank-accounts',
        label: 'All Bank Accounts',
        to: '/bank-accounts',
        icon: 'BankOutlined',
      },
      {
        key: 'pending-verification',
        label: 'Pending Verification',
        to: '/bank-accounts/pending',
        icon: 'ClockCircleOutlined',
      },
      {
        key: 'verified-accounts',
        label: 'Verified Accounts',
        to: '/bank-accounts/verified',
        icon: 'CheckCircleOutlined',
      },
      {
        key: 'rejected-accounts',
        label: 'Rejected Accounts',
        to: '/bank-accounts/rejected',
        icon: 'CloseCircleOutlined',
      },
      {
        key: 'primary-accounts',
        label: 'Primary Accounts',
        to: '/bank-accounts/primary',
        icon: 'StarOutlined',
      },
    ],
  },

  // Transactions & Finance
  {
    key: 'transactions',
    label: 'Transactions & Finance',
    icon: 'DollarOutlined',
    children: [
      {
        key: 'all-transactions',
        label: 'All Transactions',
        to: '/transactions',
        icon: 'HistoryOutlined',
      },
      {
        key: 'payments',
        label: 'Payments',
        to: '/transactions/payments',
        icon: 'CreditCardOutlined',
      },
      {
        key: 'refunds',
        label: 'Refunds',
        to: '/transactions/refunds',
        icon: 'DollarOutlined',
      },
      {
        key: 'revenue-analytics',
        label: 'Revenue Analytics',
        to: '/transactions/analytics',
        icon: 'BarChartOutlined',
      },
    ],
  },

  // User Management
  {
    key: 'user-management',
    label: 'User Management',
    icon: 'UserOutlined',
    children: [
      {
        key: 'all-users',
        label: 'All Users',
        to: '/users',
        icon: 'TeamOutlined',
      },
      // {
      //   key: 'active-users',
      //   label: 'Active Users',
      //   to: '/users/active',
      //   icon: 'CheckCircleOutlined',
      // },
      // {
      //   key: 'user-support',
      //   label: 'Support Tickets',
      //   to: '/users/support',
      //   icon: 'MessageOutlined',
      // },
    ],
  },

  // Service Management
  {
    key: 'service-management',
    label: 'Service Management',
    icon: 'ToolOutlined',
    children: [
      {
        key: 'available-services',
        label: 'Services Templates',
        to: '/service-template',
        icon: 'EyeOutlined',
      },
      {
        key: 'requested-services',
        label: 'Requested Services',
        to: '/services/requested',
        icon: 'ClockCircleOutlined',
      },
      {
        key: 'verified-services',
        label: 'Verified Services',
        to: '/services',
        icon: 'CheckCircleOutlined',
      },
      {
        key: 'add-service',
        label: 'Add New Service',
        to: '/service-template/add',
        icon: 'PlusCircleOutlined',
      },
    ],
  },

  // Product Management
  {
    key: 'product-management',
    label: 'Product Management',
    icon: 'AppstoreOutlined',
    children: [
      {
        key: 'all-products',
        label: 'All Products',
        to: '/products',
        icon: 'AppstoreOutlined',
      },
      {
        key: 'product-categories',
        label: 'Categories',
        to: '/categories',
        icon: 'TagsOutlined',
      },
      {
        key: 'inventory',
        label: 'Inventory',
        to: '/products/inventory',
        icon: 'FileTextOutlined',
      },
    ],
  },

  // Promotions & Marketing
  {
    key: 'promotions',
    label: 'Promotions & Marketing',
    icon: 'GiftOutlined',
    children: [
      {
        key: 'active-coupons',
        label: 'Active Coupons',
        to: '/coupons/active',
        icon: 'TagsOutlined',
      },
      {
        key: 'expired-coupons',
        label: 'Expired Coupons',
        to: '/coupons/expired',
        icon: 'ClockCircleOutlined',
      },
      {
        key: 'create-coupon',
        label: 'Create Coupon',
        to: '/coupons/create',
        icon: 'PlusCircleOutlined',
      },
      {
        key: 'referral-programs',
        label: 'Referral Programs',
        to: '/promotions/referrals',
        icon: 'GiftOutlined',
      },
    ],
  },

  // Analytics & Reports
  {
    key: 'analytics',
    label: 'Analytics & Reports',
    icon: 'BarChartOutlined',
    children: [
      {
        key: 'business-overview',
        label: 'Business Overview',
        to: '/analytics/overview',
        icon: 'BarChartOutlined',
      },
      {
        key: 'vendor-analytics',
        label: 'Vendor Performance',
        to: '/analytics/vendors',
        icon: 'ShopOutlined',
      },
      {
        key: 'user-analytics',
        label: 'User Insights',
        to: '/analytics/users',
        icon: 'UserOutlined',
      },
      {
        key: 'financial-reports',
        label: 'Financial Reports',
        to: '/analytics/financial',
        icon: 'DollarOutlined',
      },
    ],
  },

  // Communications
  {
    key: 'communications',
    label: 'Communications',
    icon: 'BellOutlined',
    children: [
      {
        key: 'notifications',
        label: 'All Notifications',
        to: '/notifications',
        icon: 'BellOutlined',
      },
      {
        key: 'send-notification',
        label: 'Send Notification',
        to: '/notifications/send',
        icon: 'MessageOutlined',
      },
      {
        key: 'message-templates',
        label: 'Message Templates',
        to: '/notifications/templates',
        icon: 'FileTextOutlined',
      },
    ],
  },

  // Settings
  {
    key: 'settings',
    label: 'Settings',
    icon: 'SettingOutlined',
    children: [
      {
        key: 'general-settings',
        label: 'General Settings',
        to: '/settings/general',
        icon: 'SettingOutlined',
      },
      {
        key: 'payment-settings',
        label: 'Payment Settings',
        to: '/settings/payments',
        icon: 'CreditCardOutlined',
      },
      {
        key: 'app-settings',
        label: 'App Configuration',
        to: '/settings/app',
        icon: 'AppstoreOutlined',
      },
    ],
  },
];
