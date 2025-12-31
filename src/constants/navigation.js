export const navigationItems = [
  // Dashboard - Main overview
  {
    key: 'dashboard',
    label: 'Dashboard',
    to: '/',
    icon: 'DashboardOutlined',
  },

  // Core Business Operations
  {
    key: 'booking-management',
    label: 'Bookings',
    icon: 'ShoppingCartOutlined',
    to: '/bookings',
    // children: [
    //   {
    //     key: 'all-bookings',
    //     label: 'All Bookings',
    //     to: '/bookings',
    //     icon: 'UnorderedListOutlined',
    //   },
    //   {
    //     key: 'active-bookings',
    //     label: 'Active',
    //     to: '/bookings/active',
    //     icon: 'ClockCircleOutlined',
    //   },
    //   {
    //     key: 'ongoing-bookings',
    //     label: 'Ongoing',
    //     to: '/bookings/ongoing',
    //     icon: 'PlayCircleOutlined',
    //   },
    //   {
    //     key: 'completed-bookings',
    //     label: 'Completed',
    //     to: '/bookings/completed',
    //     icon: 'CheckCircleOutlined',
    //   },
    //   {
    //     key: 'cancelled-bookings',
    //     label: 'Cancelled',
    //     to: '/bookings/cancelled',
    //     icon: 'CloseCircleOutlined',
    //   },
    //   // {
    //   //   key: 'service-bookings',
    //   //   label: 'Service Bookings',
    //   //   to: '/servicebookings',
    //   //   icon: 'ToolOutlined',
    //   // },
    // ],
  },

  // Service & Product Management
  {
    key: 'service-management',
    label: 'Services',
    icon: 'ToolOutlined',
    children: [
      {
        key: 'service-templates',
        label: 'Service Templates',
        to: '/service-template',
        icon: 'EyeOutlined',
      },
      {
        key: 'verified-services',
        label: 'Verified Services',
        to: '/services',
        icon: 'CheckCircleOutlined',
      },
      {
        key: 'requested-services',
        label: 'Pending Requests',
        to: '/services/requested',
        icon: 'ClockCircleOutlined',
      },
      {
        key: 'service-categories',
        label: 'Categories',
        to: '/service/categories',
        icon: 'TagsOutlined',
      },
      {
        key: 'addons',
        label: 'AddOns',
        to: '/addons',
        icon: 'PlusCircleOutlined',
      },
    ],
  },

  {
    key: 'product-management',
    label: 'Products',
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
        to: '/product/categories',
        icon: 'TagsOutlined',
      },
      {
        key: 'product-orders',
        label: 'Orders',
        to: '/orders',
        icon: 'ShoppingOutlined',
      },
      // {
      //   key: 'inventory',
      //   label: 'Inventory',
      //   to: '/products/inventory',
      //   icon: 'FileTextOutlined',
      // },
    ],
  },

  // User & Vendor Management
  {
    key: 'user-management',
    label: 'Users',
    icon: 'UserOutlined',
    children: [
      {
        key: 'all-users',
        label: 'All Users',
        to: '/users',
        icon: 'TeamOutlined',
      },
      // Uncomment when ready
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

  {
    key: 'vendor-management',
    label: 'Vendors',
    icon: 'ShopOutlined',
    children: [
      {
        key: 'all-vendors',
        label: 'All Vendors',
        to: '/vendors',
        icon: 'TeamOutlined',
      },
      {
        key: 'kyc-requests',
        label: 'KYC Requests',
        to: '/kyc',
        icon: 'SafetyOutlined',
      },
      // Uncomment when ready
      // {
      //   key: 'vendor-verification',
      //   label: 'Verification',
      //   to: '/vendors/verification',
      //   icon: 'CheckCircleOutlined',
      // },
    ],
  },

  // Financial Management
  {
    key: 'financial-management',
    label: 'Finance',
    icon: 'WalletOutlined',
    children: [
      // Transactions
      {
        key: 'all-transactions',
        label: 'All Transactions',
        to: '/transactions',
        icon: 'HistoryOutlined',
      },
      // {
      //   key: 'payments',
      //   label: 'Payments',
      //   to: '/transactions/payments',
      //   icon: 'CreditCardOutlined',
      // },
      // {
      //   key: 'refunds',
      //   label: 'Refunds',
      //   to: '/transactions/refunds',
      //   icon: 'DollarOutlined',
      // },

      // Wallets
      // {
      //   key: 'all-wallets',
      //   label: 'All Wallets',
      //   to: '/wallets',
      //   icon: 'WalletOutlined',
      // },
      // {
      //   key: 'user-wallets',
      //   label: 'User Wallets',
      //   to: '/wallets/users',
      //   icon: 'UserOutlined',
      // },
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
        key: 'withdrawal',
        label: 'Withdrawals',
        to: '/withdrawals',
        icon: 'TransactionOutlined',
      },
      // {
      //   key: 'frozen-wallets',
      //   label: 'Frozen Wallets',
      //   to: '/wallets/frozen',
      //   icon: 'StopOutlined',
      // },
    ],
  },

  // Bank Account Management
  {
    key: 'bank-accounts',
    label: 'Bank Accounts',
    icon: 'BankOutlined',
    to: '/bank-accounts',
    icon: 'DashboardOutlined',
    // children: [
    //   {
    //     key: 'all-bank-accounts',
    //     label: 'All Accounts',
    //     to: '/bank-accounts',
    //     icon: 'BankOutlined',
    //   },
    //   {
    //     key: 'pending-verification',
    //     label: 'Pending Verification',
    //     to: '/bank-accounts/pending',
    //     icon: 'ClockCircleOutlined',
    //   },
    //   {
    //     key: 'verified-accounts',
    //     label: 'Verified',
    //     to: '/bank-accounts/verified',
    //     icon: 'CheckCircleOutlined',
    //   },
    //   {
    //     key: 'rejected-accounts',
    //     label: 'Rejected',
    //     to: '/bank-accounts/rejected',
    //     icon: 'CloseCircleOutlined',
    //   },
    //   {
    //     key: 'primary-accounts',
    //     label: 'Primary Accounts',
    //     to: '/bank-accounts/primary',
    //     icon: 'StarOutlined',
    //   },
    // ],
  },

  // Marketing & Promotions
  {
    key: 'promotions',
    label: 'Marketing',
    icon: 'GiftOutlined',
    children: [
      {
        key: 'active-coupons',
        label: 'Coupons',
        to: '/coupons',
        icon: 'TagsOutlined',
      },
      {
        key: 'calculator-leads',
        label: 'Calculator Leads',
        to: '/calculator-leads',
        icon: 'CalculatorOutlined',
      },
      // {
      //   key: 'expired-coupons',
      //   label: 'Expired Coupons',
      //   to: '/coupons/expired',
      //   icon: 'ClockCircleOutlined',
      // },
      // {
      //   key: 'create-coupon',
      //   label: 'Create Coupon',
      //   to: '/coupons/create',
      //   icon: 'PlusCircleOutlined',
      // },
      // {
      //   key: 'referral-programs',
      //   label: 'Referral Programs',
      //   to: '/promotions/referrals',
      //   icon: 'GiftOutlined',
      // },
    ],
  },

  // Communications
  // {
  //   key: 'communications',
  //   label: 'Communications',
  //   icon: 'BellOutlined',
  //   children: [
  //     {
  //       key: 'notifications',
  //       label: 'All Notifications',
  //       to: '/notifications',
  //       icon: 'BellOutlined',
  //     },
  //     {
  //       key: 'send-notification',
  //       label: 'Send Notification',
  //       to: '/notifications/send',
  //       icon: 'MessageOutlined',
  //     },
  //     {
  //       key: 'message-templates',
  //       label: 'Templates',
  //       to: '/notifications/templates',
  //       icon: 'FileTextOutlined',
  //     },
  //   ],
  // },

  // Analytics & Reports
  // {
  //   key: 'analytics',
  //   label: 'Analytics',
  //   icon: 'BarChartOutlined',
  //   children: [
  //     {
  //       key: 'business-overview',
  //       label: 'Business Overview',
  //       to: '/analytics/overview',
  //       icon: 'BarChartOutlined',
  //     },
  //     {
  //       key: 'revenue-analytics',
  //       label: 'Revenue Analytics',
  //       to: '/transactions/analytics',
  //       icon: 'LineChartOutlined',
  //     },
  //     {
  //       key: 'vendor-analytics',
  //       label: 'Vendor Performance',
  //       to: '/analytics/vendors',
  //       icon: 'ShopOutlined',
  //     },
  //     {
  //       key: 'user-analytics',
  //       label: 'User Insights',
  //       to: '/analytics/users',
  //       icon: 'UserOutlined',
  //     },
  //     {
  //       key: 'financial-reports',
  //       label: 'Financial Reports',
  //       to: '/analytics/financial',
  //       icon: 'DollarOutlined',
  //     },
  //   ],
  // },
  {
    key: 'banner',
    label: 'Banner',
    icon: 'FlagOutlined',
    to: '/banner',
  },

  {
    key: 'membership',
    label: 'Membership',
    icon: 'CrownFilled',
    children: [
      {
        key: 'user-membership',
        label: 'User Membership',
        to: '/membership/user',
        icon: 'UserOutlined',
      },
      // {
      //   key: 'vendor-membership',
      //   label: 'Vendor Membership',
      //   to: '/membership/vendor',
      //   icon: 'ShoppingCartOutlined',
      // },
      {
        key: 'plans',
        label: 'Membership Plans',
        to: '/membership/plans',
        icon: 'ShoppingCartOutlined',
      },
    ],
  },

  // Settings - Always last
  {
    key: 'settings',
    label: 'Settings',
    icon: 'SettingOutlined',
    to: '/settings',
    // children: [
    //   {
    //     key: 'general-settings',
    //     label: 'General',
    //     to: '/settings/general',
    //     icon: 'SettingOutlined',
    //   },
    //   {
    //     key: 'payment-settings',
    //     label: 'Payments',
    //     to: '/settings/payments',
    //     icon: 'CreditCardOutlined',
    //   },
    //   {
    //     key: 'app-settings',
    //     label: 'App Configuration',
    //     to: '/settings/app',
    //     icon: 'AppstoreOutlined',
    //   },
    // ],
  },
];
