import axios from 'axios';

import { authStore } from '../features/auth/hooks/useAuthStore';

const API_BASE_URL =
  import.meta.env.VITE_APP_ENVIRONMENT === 'development'
    ? import.meta.env.VITE_APP_LOCALHOST_BASE_URL
    : import.meta.env.VITE_APP_BASE_URL;

// Create axios instance
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
  // Required so the httpOnly refresh-token cookie is sent/received on auth calls
  withCredentials: true,
});

apiClient.interceptors.request.use(
  (config) => {
    const token = authStore.getState().accessToken;
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    console.error('API Response Error:', {
      status: error.response?.status,
      message: error.response?.data?.message || error.message,
      data: error.response?.data,
      raw: error,
    });

    // Handle specific error cases
    if (error.response?.status === 401) {
      console.warn('Unauthorized access - token may be expired');
    }

    if (error.response?.status === 403) {
      console.warn('Forbidden - insufficient permissions');
    }

    if (error.response?.status === 500) {
      console.error('Server error occurred');
    }

    return Promise.reject({
      status: error.response?.status,
      message: error.response?.data?.message || error.message,
      data: error.response?.data,
      raw: error,
    });
  }
);

// Export default for backward compatibility if needed
export default apiClient;
