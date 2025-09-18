import axios from 'axios';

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
});

// Request interceptor for auth tokens
apiClient.interceptors.request.use(
  (config) => {
    // Check both localStorage and sessionStorage for token
    const token = localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken');
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      // console.log('Token attached to request:', token.substring(0, 20) + '...');
    } else {
      console.warn('No access token found in storage');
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
    // Return the full response object instead of just response.data
    // This gives more flexibility to handle different response structures
    return response.data;
  },
  (error) => {
    console.error('API Response Error:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message,
    });

    // Handle specific error cases
    if (error.response?.status === 401) {
      console.warn('Unauthorized access - token may be expired');
      // Don't automatically redirect here, let the AuthContext handle it
      // This prevents infinite loops and gives better control
    }

    if (error.response?.status === 403) {
      console.warn('Forbidden - insufficient permissions');
    }

    if (error.response?.status === 500) {
      console.error('Server error occurred');
    }

    return Promise.reject(error);
  }
);

// Utility function to check if token exists
export const hasValidToken = () => {
  const token = localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken');
  return !!token;
};

// Utility function to clear all tokens
export const clearTokens = () => {
  localStorage.removeItem('accessToken');
  sessionStorage.removeItem('accessToken');
};

// Export default for backward compatibility if needed
export default apiClient;
