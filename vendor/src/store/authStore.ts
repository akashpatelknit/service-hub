import { create } from 'zustand';
import type { VendorProfile } from '@/api/types';

interface AuthState {
  accessToken: string | null;
  /**
   * In-memory fallback for the refresh flow — see setTokens. Not the primary
   * mechanism (the httpOnly cookie is), just a backstop for when that cookie can't
   * reach the API (e.g. frontend and backend deployed on different sites, where the
   * cookie's SameSite=Strict means browsers never attach it cross-site). api/client.ts
   * sends this in the refresh request body, mirroring how accessToken already falls
   * back to a Bearer header for the same reason.
   */
  refreshToken: string | null;
  vendor: VendorProfile | null;
  /** True once the boot-time session check (GET /auth/vendor/me) has settled — gates rendering auth-dependent UI to avoid a logged-out flash. */
  isInitialized: boolean;
  /**
   * Bumped by every mutation below. Lets a long-running async op (client.ts's
   * refresh-on-401 flow) detect that the session it started acting on has since
   * moved on — e.g. a login completed while a stale, pre-login refresh attempt was
   * still in flight — and skip applying its now-outdated result instead of
   * clobbering the newer session.
   */
  sessionVersion: number;
  setSession: (accessToken: string, vendor: VendorProfile) => void;
  setAccessToken: (accessToken: string) => void;
  /** Login/signup/refresh all issue a fresh pair together — see refreshToken above for why both are kept. */
  setTokens: (accessToken: string, refreshToken: string) => void;
  setVendor: (vendor: VendorProfile | null) => void;
  setInitialized: () => void;
  clearSession: () => void;
}

/**
 * Access token lives in memory only (never persisted) — the backend issues a
 * short-lived access token (15min) plus a 7-day httpOnly refresh cookie. On reload,
 * the token is gone from memory but the refresh cookie survives; the first
 * authenticated request 401s, the api/client.ts interceptor silently refreshes, and
 * the session is transparently restored. See queries/useAuthQueries.ts `useMe`.
 */
export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  refreshToken: null,
  vendor: null,
  isInitialized: false,
  sessionVersion: 0,
  setSession: (accessToken, vendor) => set((state) => ({ accessToken, vendor, sessionVersion: state.sessionVersion + 1 })),
  setAccessToken: (accessToken) => set((state) => ({ accessToken, sessionVersion: state.sessionVersion + 1 })),
  setTokens: (accessToken, refreshToken) =>
    set((state) => ({ accessToken, refreshToken, sessionVersion: state.sessionVersion + 1 })),
  setVendor: (vendor) => set((state) => ({ vendor, sessionVersion: state.sessionVersion + 1 })),
  setInitialized: () => set({ isInitialized: true }),
  clearSession: () =>
    set((state) => ({ accessToken: null, refreshToken: null, vendor: null, sessionVersion: state.sessionVersion + 1 })),
}));
