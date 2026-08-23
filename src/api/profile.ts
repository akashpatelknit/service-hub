import { authApi } from './auth';
import type { UpdateVendorProfilePayload, VendorProfile } from './types';

/**
 * PATCH /auth/vendor/me is now live (CoreAccessor.updateVendorCoreFields), covering
 * name/email/phone/dob/purpose/serviceRadius/isAvailable — the fields that actually
 * exist on the Vendor model. There's still no isOnline-toggle endpoint exposed here
 * deliberately: that's presence/connectivity state, not a profile edit, and nothing
 * in this app calls it yet.
 */
export const profileApi = {
  getMe: (): Promise<VendorProfile> => authApi.me(),
  updateMe: (payload: UpdateVendorProfilePayload): Promise<VendorProfile> => authApi.updateMe(payload),
};
