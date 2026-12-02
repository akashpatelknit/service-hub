import { create } from 'zustand';

// Auth state lives in memory only — never persisted to localStorage/sessionStorage.
// The refresh token is an httpOnly cookie the browser manages; this store never sees it.
export const authStore = create((set) => ({
  accessToken: null,
  admin: null,
  role: null,
  subRole: null,
  // Resource -> allowed-actions map, mirroring the backend's ADMIN_SUB_ROLE_PERMISSIONS
  // shape exactly (e.g. { wallets: ['READ', 'UPDATE'] }) — not a flat permission-string list.
  permissions: {},
  isAuthenticated: false,
  // True until the initial "is there a live session" check (useCurrentAdmin) has settled once.
  isSessionChecked: false,

  // Deliberately does not take accessToken — that's only ever set via setAccessToken (by
  // login's token response or the refresh interceptor), so a profile refetch here can never
  // clobber a token some other flow just set.
  setSession: ({ admin, role, subRole, permissions }) =>
    set({
      admin,
      role: role ?? null,
      subRole: subRole ?? null,
      permissions: permissions ?? {},
      isAuthenticated: true,
      isSessionChecked: true,
    }),

  setAccessToken: (accessToken) => set({ accessToken }),

  setSessionChecked: () => set({ isSessionChecked: true }),

  clearSession: () =>
    set({
      accessToken: null,
      admin: null,
      role: null,
      subRole: null,
      permissions: {},
      isAuthenticated: false,
      isSessionChecked: true,
    }),
}));

export const useAuthStore = () => ({
  accessToken: authStore((state) => state.accessToken),
  admin: authStore((state) => state.admin),
  role: authStore((state) => state.role),
  subRole: authStore((state) => state.subRole),
  permissions: authStore((state) => state.permissions),
  isAuthenticated: authStore((state) => state.isAuthenticated),
  isSessionChecked: authStore((state) => state.isSessionChecked),
  setSession: authStore((state) => state.setSession),
  setAccessToken: authStore((state) => state.setAccessToken),
  setSessionChecked: authStore((state) => state.setSessionChecked),
  clearSession: authStore((state) => state.clearSession),
});
