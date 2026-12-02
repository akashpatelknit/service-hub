import { useQuery } from '@tanstack/react-query';
import { dashboardOverviewApi } from '../services/dashboardOverview.api';

const KEY = ['dashboard-overview'];

export const useDashboardSummary = (params) =>
  useQuery({ queryKey: [...KEY, 'summary', params], queryFn: () => dashboardOverviewApi.getSummary(params) });

export const useRevenueTrend = (params) =>
  useQuery({ queryKey: [...KEY, 'revenue-trend', params], queryFn: () => dashboardOverviewApi.getRevenueTrend(params) });

export const useCategoryPerformance = (params) =>
  useQuery({
    queryKey: [...KEY, 'category-performance', params],
    queryFn: () => dashboardOverviewApi.getCategoryPerformance(params),
  });

// Not date-range scoped — live operational counts, so a shorter refetch interval
// keeps the "needs attention" row from going stale while an admin sits on the page.
export const useActionNeeded = () =>
  useQuery({ queryKey: [...KEY, 'action-needed'], queryFn: () => dashboardOverviewApi.getActionNeeded(), refetchInterval: 60_000 });

export const useRecentActivity = (params = { limit: 10 }) =>
  useQuery({ queryKey: [...KEY, 'recent-activity', params], queryFn: () => dashboardOverviewApi.getRecentActivity(params) });
