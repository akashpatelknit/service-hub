import { create } from 'zustand';
import type { CustomerProfile } from '@/api/types';

interface AuthState {
  accessToken: string | null;
  user: CustomerProfile | null;
  /** True once the boot-time session check (GET /auth/user/me) has settled — gates rendering auth-dependent UI to avoid a logged-out flash. */
  isInitialized: boolean;
  /**
   * Bumped by every mutation below. Lets a long-running async op (client.ts's
   * refresh-on-401 flow) detect that the session it started acting on has since
   * moved on — e.g. a login completed while a stale, pre-login refresh attempt was
   * still in flight — and skip applying its now-outdated result instead of
   * clobbering the newer session.
   */
  sessionVersion: number;
  setSession: (accessToken: string, user: CustomerProfile) => void;
  setAccessToken: (accessToken: string) => void;
  setUser: (user: CustomerProfile | null) => void;
  setInitialized: () => void;
  clearSession: () => void;
}

/**
 * Access token lives in memory only (never persisted) — the backend issues a
 * short-lived access token (15min) plus a 7-day httpOnly refresh cookie. On reload,
 * the token is gone from memory but the refresh cookie survives; the first
 * authenticated request 401s, the client.ts interceptor silently refreshes, and the
 * session is transparently restored. See queries/useAuthQueries.ts `useMe`.
 */
export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  user: null,
  isInitialized: false,
  sessionVersion: 0,
  setSession: (accessToken, user) => set((state) => ({ accessToken, user, sessionVersion: state.sessionVersion + 1 })),
  setAccessToken: (accessToken) => set((state) => ({ accessToken, sessionVersion: state.sessionVersion + 1 })),
  setUser: (user) => set((state) => ({ user, sessionVersion: state.sessionVersion + 1 })),
  setInitialized: () => set({ isInitialized: true }),
  clearSession: () => set((state) => ({ accessToken: null, user: null, sessionVersion: state.sessionVersion + 1 })),
}));
