import { apiDelete, apiGet, apiPost } from './client';
import type {
  CatalogTargetSummary,
  ListServiceOfferRequestsParams,
  PaginatedResult,
  ServiceOfferRequest,
  ServiceOfferTargetType,
} from './types';

/**
 * `/v1/service-catalog/vendor-services` — the real request-approval-to-offer flow
 * (features/service-catalog/routes/vendorService.routes.js), granted at the Category
 * or Subcategory level. Requires KYC verified server-side; every /app/* route is
 * already gated behind that (see RequireApprovedVendor), so this module never needs
 * its own KYC check.
 */
const BASE = '/service-catalog/vendor-services';

export const serviceOfferRequestsApi = {
  listAvailable: (params?: { page?: number; limit?: number; category?: string; search?: string }) =>
    apiGet<PaginatedResult<CatalogTargetSummary>>(`${BASE}/available`, { params }),

  listMine: (params?: ListServiceOfferRequestsParams) =>
    apiGet<PaginatedResult<ServiceOfferRequest>>(`${BASE}/me`, { params }),

  request: (targetType: ServiceOfferTargetType, targetId: string) =>
    apiPost<ServiceOfferRequest>(BASE, { targetType, targetId }),

  withdraw: (id: string) => apiDelete<null>(`${BASE}/${id}`),
};
