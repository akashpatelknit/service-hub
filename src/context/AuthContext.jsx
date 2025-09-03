import React, { createContext, useContext, useState, useEffect } from 'react';
import apiClient from '../apis/client';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true); // Start with true
  const [error, setError] = useState(null);
  const [initialized, setInitialized] = useState(false); // Add initialization flag

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const getUserProfile = async (token) => {
    try {
      // Set token in localStorage and apiClient headers
      localStorage.setItem('accessToken', token);
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      // Make API call to get current user profile
      const response = await apiClient.get('/admin-auth/current-user');

      if (!response || !response.data) {
        throw new Error('User not found in system. Please contact administrator.');
      }

      const userData = response.data;

      // Check if user is blocked
      if (userData.isBlocked) {
        throw new Error('Your account has been blocked. Please contact administrator.');
      }

      return userData;
    } catch (error) {
      // Remove token if there's an error
      localStorage.removeItem('accessToken');
      delete apiClient.defaults.headers.common['Authorization'];

      if (error.response?.status === 404) {
        throw new Error('User not found in system. Please contact administrator.');
      } else if (error.response?.status === 401) {
        throw new Error('Session expired. Please login again.');
      }

      console.error('Error fetching user profile:', error);
      throw error;
    }
  };

  // Login function
  const login = async (email, password, username) => {
    try {
      setLoading(true);
      setError(null);

      // Make login API call
      const response = await apiClient.post('/admin-auth/login', {
        email,
        password,
        username,
      });

      if (!response.data || !response.success) {
        throw new Error(response.data?.message || 'Login failed');
      }

      const { user: userData, tokens } = response.data;

      // Set tokens in localStorage
      localStorage.setItem('accessToken', tokens.accessToken);
      localStorage.setItem('refreshToken', tokens.refreshToken);

      // Set authorization header for future requests
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${tokens.accessToken}`;

      const profile = await getUserProfile(tokens.accessToken);

      setUser(profile);
      setUserProfile(profile);
      setInitialized(true);

      return { success: true, user: userData };
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Login failed';
      setError(errorMessage);
      setUser(null);
      setUserProfile(null);
      // Clear any stored tokens
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      delete apiClient.defaults.headers.common['Authorization'];

      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = async () => {
    try {
      setLoading(true);

      // Optional: Make logout API call to invalidate tokens on server
      try {
        await apiClient.post('/admin-auth/logout');
      } catch (logoutError) {
        // Continue with local logout even if server logout fails
        console.warn('Server logout failed:', logoutError);
      }

      // Clear local state and storage
      setUser(null);
      setUserProfile(null);
      setError(null);
      setInitialized(true); // Keep initialized as true

      // Clear tokens
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      sessionStorage.removeItem('accessToken');
      delete apiClient.defaults.headers.common['Authorization'];
    } catch (error) {
      console.error('Logout error:', error);
      setError('Failed to logout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Get current access token
  const getToken = () => {
    return localStorage.getItem('accessToken');
  };

  // Refresh token function
  const refreshToken = async () => {
    try {
      const refreshTokenValue = localStorage.getItem('refreshToken');

      if (!refreshTokenValue) {
        throw new Error('No refresh token available');
      }

      const response = await apiClient.post('/admin-auth/refresh-token', {
        refreshToken: refreshTokenValue,
      });

      if (!response.data || !response.data.success) {
        throw new Error('Token refresh failed');
      }

      const { accessToken, refreshToken: newRefreshToken } = response.data.tokens;

      // Update tokens in localStorage
      localStorage.setItem('accessToken', accessToken);
      if (newRefreshToken) {
        localStorage.setItem('refreshToken', newRefreshToken);
      }

      // Update authorization header
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;

      return accessToken;
    } catch (error) {
      console.error('Error refreshing token:', error);

      // If refresh fails, logout user
      await logout();
      throw new Error('Session expired. Please login again.');
    }
  };

  // API request helper with automatic token refresh
  const apiRequest = async (endpoint, method = 'GET', data = null, retryCount = 0) => {
    try {
      const token = getToken();
      if (token) {
        apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      }

      let response;
      switch (method.toUpperCase()) {
        case 'GET':
          response = await apiClient.get(endpoint);
          break;
        case 'POST':
          response = await apiClient.post(endpoint, data);
          break;
        case 'PUT':
          response = await apiClient.put(endpoint, data);
          break;
        case 'DELETE':
          response = await apiClient.delete(endpoint);
          break;
        case 'PATCH':
          response = await apiClient.patch(endpoint, data);
          break;
        default:
          throw new Error(`Unsupported method: ${method}`);
      }

      return response;
    } catch (error) {
      // Handle authentication errors with token refresh
      if (error.response?.status === 401 && retryCount === 0) {
        try {
          await refreshToken();
          // Retry the request once with new token
          return await apiRequest(endpoint, method, data, 1);
        } catch (refreshError) {
          throw refreshError;
        }
      }

      // Handle other errors
      if (error.response?.status === 403) {
        throw new Error('Access denied. You do not have permission to perform this action.');
      }

      throw error;
    }
  };

  // Check authentication state on app load
  useEffect(() => {
    const checkAuthState = async () => {
      try {
        // Don't set loading here, it's already true from initial state
        const token = getToken();

        if (token) {
          try {
            const profile = await getUserProfile(token);
            setUser(profile);
            setUserProfile(profile);
          } catch (error) {
            console.error('Auth validation error:', error);
            setError(error.message);
            setUser(null);
            setUserProfile(null);

            // Clear invalid tokens
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            delete apiClient.defaults.headers.common['Authorization'];
          }
        } else {
          // No token found
          setUser(null);
          setUserProfile(null);
        }
      } catch (error) {
        console.error('Auth state check error:', error);
        setError('Authentication error occurred.');
        setUser(null);
        setUserProfile(null);
      } finally {
        setLoading(false);
        setInitialized(true);
      }
    };

    checkAuthState();
  }, []);

  // Check if user has specific role
  const hasRole = (role) => {
    if (!userProfile?.roles || !Array.isArray(userProfile.roles)) {
      return false;
    }
    return userProfile.roles.includes(role);
  };

  // Check if user is admin
  const isAdmin = () => {
    return hasRole('admin');
  };

  // Check if user is vendor
  const isVendor = () => {
    return hasRole('vendor');
  };

  // Check if user has any of the specified roles
  const hasAnyRole = (roles) => {
    if (!Array.isArray(roles)) {
      return false;
    }
    return roles.some((role) => hasRole(role));
  };

  const contextValue = {
    // State
    user,
    userProfile,
    loading,
    error,
    initialized,

    // Authentication methods
    login,
    logout,

    // Utility methods
    getToken,
    refreshToken,
    apiRequest,

    // Role checks
    hasRole,
    hasAnyRole,
    isAdmin,
    isVendor,

    // Computed values
    isAuthenticated: !!user && !!userProfile,
    userName: userProfile?.fullName || userProfile?.username || 'User',
    userEmail: userProfile?.email || '',
    userRoles: userProfile?.roles || [],
  };

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
