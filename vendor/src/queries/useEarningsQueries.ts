import { useQuery } from '@tanstack/react-query';
import { activityApi, earningsApi, notificationsApi } from '@/api/earnings';
import { queryKeys } from '@/lib/queryKeys';

export function useEarningsSummary() {
  return useQuery({
    queryKey: queryKeys.earnings.summary(),
    queryFn: earningsApi.getSummary,
  });
}

export function useActivityFeed() {
  return useQuery({
    queryKey: queryKeys.activity.list(),
    queryFn: activityApi.list,
  });
}

export function useNotifications() {
  return useQuery({
    queryKey: queryKeys.notifications.list(),
    queryFn: notificationsApi.list,
  });
}
