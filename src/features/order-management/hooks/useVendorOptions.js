import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/apis/client';
import { ENDPOINTS } from '@/apis/endpoints';

// No packaged vendor-select component exists yet in the admin panel — only this same
// raw pattern inlined once, in components/drawer/BookingFilterSidebar.jsx. Endpoint
// already returns antd-Select-ready {label, value} options, so no mapping needed here.
export const useVendorOptions = () =>
  useQuery({
    queryKey: ['options', 'vendors'],
    queryFn: async () => {
      const response = await apiClient.get(ENDPOINTS.OPTIONS.VENDORS);
      return response.data;
    },
    staleTime: 1000 * 60 * 5,
  });
