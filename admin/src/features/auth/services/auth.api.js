import { apiClient } from '../../../apis/client';
import { ENDPOINTS } from '../../../apis/endpoints';
import { authStore } from '../hooks/useAuthStore';

// Backend envelope is `{ success, message, data }`; apiClient's response interceptor
// already unwraps the axios response down to that envelope, so service functions
// only ever destructure `.data` off of it.
//
// GET /auth/admin/me's `data` is the sanitized admin document itself (with a
// `permissions` field the backend attaches from ADMIN_SUB_ROLE_PERMISSIONS[subRole]),
// not wrapped in an { admin: ... } envelope.
const toProfile = (adminDoc) => ({
  admin: adminDoc,
  role: 'admin',
  subRole: adminDoc.subRole,
  permissions: adminDoc.permissions ?? {},
});

export const authApi = {
  login: async ({ identifier, password }) => {
    // Login only ever returns { accessToken, refreshToken } — no profile data — so the
    // admin's own record has to be fetched separately via /me right after.
    const response = await apiClient.post(ENDPOINTS.AUTH.LOGIN, { identifier, password, provider: 'email' });
    authStore.getState().setAccessToken(response.data.accessToken);
    return authApi.getCurrentAdmin();
  },

  logout: async () => {
    // Best-effort — the backend clears both httpOnly cookies on this call.
    // Session is cleared client-side regardless of whether this succeeds.
    await apiClient.post(ENDPOINTS.AUTH.LOGOUT);
  },

  refreshAccessToken: async () => {
    const response = await apiClient.post(ENDPOINTS.AUTH.REFRESH);
    return response.data.accessToken;
  },

  getCurrentAdmin: async () => {
    const response = await apiClient.get(ENDPOINTS.AUTH.ME);
    return toProfile(response.data);
  },
};

// Single in-flight refresh shared across concurrent 401s, so a burst of requests
// that all expire at once triggers one /auth/admin/refresh call, not one per request.
let refreshPromise = null;

const forceLogout = () => {
  authStore.getState().clearSession();
  if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
    window.location.assign('/login');
  }
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.status;
    const originalRequest = error.raw?.config;

    // A 401 from the refresh endpoint itself means the refresh token is dead —
    // must not re-enter this same retry flow, or it awaits `refreshPromise` from
    // inside the call that produces `refreshPromise`, deadlocking forever (this
    // masqueraded as an infinite login-page loading spinner: the hung promise
    // chain kept useCurrentAdmin's query pending, so isSessionChecked never
    // flipped to true and ProtectedRoute never got past the loader).
    if (status !== 401 || !originalRequest || originalRequest._retry || originalRequest.url === ENDPOINTS.AUTH.REFRESH) {
      return Promise.reject(error);
    }
    originalRequest._retry = true;

    try {
      refreshPromise ??= authApi.refreshAccessToken().finally(() => {
        refreshPromise = null;
      });
      const accessToken = await refreshPromise;
      authStore.getState().setAccessToken(accessToken);
      return apiClient(originalRequest);
    } catch (refreshError) {
      forceLogout();
      return Promise.reject(refreshError);
    }
  }
);
