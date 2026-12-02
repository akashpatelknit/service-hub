import { apiClient } from '@/apis/client';
import { ENDPOINTS } from '@/apis/endpoints';

const DASHBOARD = ENDPOINTS.ADMIN_DASHBOARD;

export const dashboardOverviewApi = {
  getSummary: async (params) => {
    const response = await apiClient.get(DASHBOARD.SUMMARY, { params });
    return response.data;
  },
  getRevenueTrend: async (params) => {
    const response = await apiClient.get(DASHBOARD.REVENUE_TREND, { params });
    return response.data;
  },
  getCategoryPerformance: async (params) => {
    const response = await apiClient.get(DASHBOARD.CATEGORY_PERFORMANCE, { params });
    return response.data;
  },
  getActionNeeded: async () => {
    const response = await apiClient.get(DASHBOARD.ACTION_NEEDED);
    return response.data;
  },
  getRecentActivity: async (params) => {
    const response = await apiClient.get(DASHBOARD.RECENT_ACTIVITY, { params });
    return response.data;
  },
};
