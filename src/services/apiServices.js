import axios from 'axios';

const apiService = axios.create({
  baseURL:
    import.meta.env.VITE_APP_ENVIRONMENT === 'development'
      ? import.meta.env.VITE_APP_LOCALHOST_BASE_URL
      : import.meta.env.VITE_APP_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

const refreshApi = axios.create({
  baseURL:
    import.meta.env.VITE_APP_ENVIRONMENT === 'development'
      ? import.meta.env.VITE_APP_LOCALHOST_BASE_URL
      : import.meta.env.VITE_APP_BASE_URL,
  timeout: 5000,
  withCredentials: true,
});

apiService.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiService.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;

    // Prevent retrying if already retried once
    // if (error.response?.status === 401 && !originalRequest._retry) {
    //   originalRequest._retry = true; // Mark the request as retried

    //   try {
    //     // Attempt to refresh the token
    //     const response = await refreshApi.get('/admin-auth/refresh-token');
    //     const { accessToken } = response.data.data;

    //     // Store the new token
    //     localStorage.setItem('accessToken', accessToken);

    //     // Update Axios defaults and original request headers
    //     api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
    //     originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;

    //     // Retry the original request with the new token
    //     return api(originalRequest);
    //   } catch (refreshError) {
    //     // If refresh fails, redirect to login
    //     localStorage.removeItem('accessToken');
    //     // window.location.href = '/login'
    //     return Promise.reject(refreshError);
    //   }
    // }

    return Promise.reject(error);
  }
);

const api = {
  async get(url, params = {}, setter) {
    try {
      const response = await apiService.get(url, { params });
      if (setter) setter(response.data);
      return response;
    } catch (error) {
      console.error(`API Error: ${url}`, error.response || error.message);
      throw error.response || error.message;
    }
  },
  async post(url, data = {}, setter) {
    try {
      const response = await apiService.post(url, data);
      if (setter) setter(response.data);
      return response.data;
    } catch (error) {
      console.error(`API Error: ${url}`, error.response || error.message);
      throw error.response || error.message;
    }
  },
  async put(url, data = {}, setter) {
    try {
      const response = await apiService.put(url, data);
      if (setter) setter(response.data);
      return response;
    } catch (error) {
      console.error(`API Error: ${url}`, error.response || error.message);
      throw error.response || error.message;
    }
  },
  async delete(url, setter) {
    try {
      const response = await apiService.delete(url);
      if (setter) setter(response.data);
      return response;
    } catch (error) {
      console.error(`API Error: ${url}`, error.response || error.message);
      throw error.response || error.message;
    }
  },
};

export default api;
