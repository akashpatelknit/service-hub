import { io } from 'socket.io-client';
import { authStore } from '@/features/auth/hooks/useAuthStore';

const API_BASE_URL =
  import.meta.env.VITE_APP_ENVIRONMENT === 'development' ? 'http://localhost:8000' : 'https://ao1.onrender.com';

let adminSocket = null;

// Live admin-dashboard notification feed (new bookings, KYC submissions, payment
// events) — a dedicated, JWT-authenticated /admin namespace, separate from the
// legacy unauthenticated socket in `./socket.js`. `auth` is a function so
// socket.io-client re-reads the current access token on every (re)connect
// attempt, picking up a rotated token automatically without extra wiring.
export const connectAdminSocket = () => {
  if (adminSocket) return adminSocket;

  adminSocket = io(`${API_BASE_URL}/admin`, {
    withCredentials: true,
    auth: (cb) => cb({ token: authStore.getState().accessToken }),
  });

  return adminSocket;
};

export const disconnectAdminSocket = () => {
  adminSocket?.disconnect();
  adminSocket = null;
};

export const getAdminSocket = () => adminSocket;
