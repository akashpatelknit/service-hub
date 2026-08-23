import { apiGet, apiPatch, apiPost } from './client';
import type { AuthTokens, LoginPayload, ResetPasswordPayload, SignupPayload, UpdateVendorProfilePayload, VendorProfile } from './types';

const BASE = '/auth/vendor';

export const authApi = {
  signup: (payload: SignupPayload) => apiPost<AuthTokens>(`${BASE}/signup`, { provider: 'email', ...payload }),

  login: (payload: LoginPayload) => apiPost<AuthTokens>(`${BASE}/login`, { provider: 'email', ...payload }),

  refresh: () => apiPost<AuthTokens>(`${BASE}/refresh`),

  me: () => apiGet<VendorProfile>(`${BASE}/me`),

  updateMe: (payload: UpdateVendorProfilePayload) => apiPatch<VendorProfile>(`${BASE}/me`, payload),

  logout: () => apiPost<void>(`${BASE}/logout`),

  forgotPassword: (email: string) => apiPost<void>(`${BASE}/forgot-password`, { email }),

  resetPassword: (payload: ResetPasswordPayload) => apiPost<void>(`${BASE}/reset-password`, payload),

  changePassword: (oldPassword: string, newPassword: string) =>
    apiPatch<void>(`${BASE}/change-password`, { oldPassword, newPassword }),
};
