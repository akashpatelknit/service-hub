export const USER_TABLE_CONFIG = {
  pageSize: 10,
  defaultFilters: {
    search: '',
    status: 'all',
    verification: 'all',
    role: 'all',
    dateRange: null,
  },
};

export const FILTER_OPTIONS = {
  verification: [
    { value: 'all', label: 'All Status' },
    { value: 'verified', label: 'Verified' },
    { value: 'pending', label: 'Pending' },
    { value: 'rejected', label: 'Rejected' },
  ],
  membership: [
    { value: 'all', label: 'All Types' },
    { value: 'basic', label: 'Basic' },
    { value: 'premium', label: 'Premium' },
  ],
};
