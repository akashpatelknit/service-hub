import { apiGet, apiPatch } from './client';
import type { ListVendorOrdersParams, ServiceOrderStatus, VendorJob } from './types';

/**
 * `/v1/vendor/orders` — new endpoints added alongside this app (see backend PR notes),
 * mounted at src/features/service-booking/routes/vendorOrder.routes.js, gated
 * authenticate + requireIdentity(IDENTITIES.VENDOR). They did not exist before this
 * app was built: the pre-existing order routes are user-only (/v1/orders) or
 * admin-only (/v1/admin/orders), neither reachable with a vendor JWT.
 *
 * Frontend-facing name is "Bookings" (matches the vendor nav/UI); the type/backend
 * names (VendorJob, ServiceOrderStatus, /vendor/orders) are unchanged from the
 * backend's own vocabulary — only this module and its consumers use "bookings".
 */
const BASE = '/vendor/orders';

export const bookingsApi = {
  list: (params?: ListVendorOrdersParams) => apiGet<VendorJob[]>(BASE, { params }),

  get: (orderNumber: string) => apiGet<VendorJob>(`${BASE}/${orderNumber}`),

  /** Only the assigned→in-progress and in-progress→completed edges are accepted server-side. */
  updateStatus: (orderNumber: string, status: ServiceOrderStatus) =>
    apiPatch<VendorJob>(`${BASE}/${orderNumber}/status`, { status }),
};
