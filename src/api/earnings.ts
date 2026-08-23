import { mockActivity, mockEarnings, mockNotifications } from '@/data/mockVendorData';
import type { ActivityEvent, EarningsSummary, VendorNotification } from './types';

/**
 * No earnings/stats endpoint is wired into this frontend yet — the real
 * GET /vendor/stats and GET /transactions/vendor/:id exist server-side but aren't
 * consumed by any src/api/*.ts module here (confirmed by reading service-hub-backend
 * routes). See the mock-data note in api/types.ts.
 */
const DELAY_MS = 250;
const delay = <T>(value: T) => new Promise<T>((resolve) => setTimeout(() => resolve(value), DELAY_MS));

export const earningsApi = {
  getSummary: (): Promise<EarningsSummary> => delay(mockEarnings),
};

export const activityApi = {
  list: (): Promise<ActivityEvent[]> => delay(mockActivity),
};

export const notificationsApi = {
  list: (): Promise<VendorNotification[]> => delay(mockNotifications),
};
