import { authApi } from './auth';
import type { VendorProfile } from './types';

/**
 * No vendor self-profile-update endpoint exists yet (no PATCH /vendor/me — see
 * features/vendor-profile, which doesn't exist; only GET /auth/vendor/me is live).
 * There is also no isOnline-toggle endpoint (CoreAccessor.updateVendorCoreFields is
 * defined but has zero callers in the live route tree). Until those land, this
 * module only re-exposes the read path; the Profile tab's availability toggle is a
 * visual-only stub (see components/layout/TopBar.tsx) and clearly flagged as such.
 */
export const profileApi = {
  getMe: (): Promise<VendorProfile> => authApi.me(),
};
