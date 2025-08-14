// contexts/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, getIdToken } from 'firebase/auth';
import { auth } from '../lib/firebase';
import apiClient from '../apis/client';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Clear error after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  // Single function to get user profile and validate system user
  const getUserProfileAndValidate = async (firebaseUser) => {
    try {
      // Get Firebase token first
      const token = await getIdToken(firebaseUser);

      // Set token in localStorage for the API call
      localStorage.setItem('accessToken', token);

      // Make API call to get user profile (this also validates if user exists)
      const response = await apiClient.get(`/admin-auth/current-user/${firebaseUser.uid}`);

      if (!response || !response.data) {
        throw new Error('User not found in system. Please contact administrator.');
      }

      const userData = response.data;

      // Check if user is blocked
      if (userData.isBlocked) {
        throw new Error('You are blocked. Please contact administrator.');
      }

      return userData;
    } catch (error) {
      // Remove token if there's an error
      localStorage.removeItem('accessToken');

      if (error.response?.status === 404) {
        throw new Error('User not found in system. Please contact administrator.');
      }

      console.error('Error fetching user profile:', error);
      throw error;
    }
  };

  // Login function
  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);

      // Sign in with Firebase
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      // Get user profile and validate in one call
      const systemUser = await getUserProfileAndValidate(firebaseUser);

      setUser(firebaseUser);
      setUserProfile(systemUser);
      return { success: true, user: firebaseUser };
    } catch (error) {
      console.error('Login error:', error);
      setError(error.message);
      setUser(null);
      setUserProfile(null);

      // Sign out from Firebase if there was an error
      try {
        await signOut(auth);
      } catch (signOutError) {
        console.error('Error signing out:', signOutError);
      }

      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = async () => {
    try {
      setLoading(true);
      await signOut(auth);
      setUser(null);
      setUserProfile(null);
      setError(null);

      // Clear tokens
      localStorage.removeItem('accessToken');
      sessionStorage.removeItem('accessToken');
    } catch (error) {
      console.error('Logout error:', error);
      setError('Failed to logout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Get current user token (for API calls)
  const getToken = async () => {
    if (user) {
      try {
        return await getIdToken(user, true); // Force refresh
      } catch (error) {
        console.error('Error getting token:', error);
        return null;
      }
    }
    return null;
  };

  // Refresh Firebase token and update localStorage
  const refreshToken = async () => {
    try {
      const token = await getToken();
      if (token) {
        localStorage.setItem('accessToken', token);
        return token;
      }
      return null;
    } catch (error) {
      console.error('Error refreshing Firebase token:', error);
      return null;
    }
  };

  // API request helper using your existing API service
  const apiRequest = async (endpoint, method = 'GET', data = null) => {
    try {
      // Ensure we have a fresh token
      await refreshToken();

      switch (method.toUpperCase()) {
        case 'GET':
          return await apiClient.get(endpoint);
        case 'POST':
          return await apiClient.post(endpoint, data);
        case 'PUT':
          return await apiClient.put(endpoint, data);
        case 'DELETE':
          return await apiClient.delete(endpoint);
        default:
          throw new Error(`Unsupported method: ${method}`);
      }
    } catch (error) {
      console.error('API request error:', error);

      // Handle authentication errors
      if (error.response?.status === 401) {
        await logout();
        throw new Error('Session expired. Please login again.');
      }

      throw error;
    }
  };

  // Check authentication state on app load
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        setLoading(true);

        if (firebaseUser) {
          try {
            const profile = await getUserProfileAndValidate(firebaseUser);
            setUser(firebaseUser);
            setUserProfile(profile);
          } catch (error) {
            console.error('Auth validation error:', error);
            setError(error.message);
            setUser(null);
            setUserProfile(null);
            await signOut(auth);
          }
        } else {
          // User is signed out
          setUser(null);
          setUserProfile(null);
          localStorage.removeItem('accessToken');
          sessionStorage.removeItem('accessToken');
        }
      } catch (error) {
        console.error('Auth state change error:', error);
        setError('Authentication error occurred.');
        setUser(null);
        setUserProfile(null);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  // Check if user has specific permission
  const hasPermission = (permission) => {
    return userProfile?.permissions?.includes(permission) || false;
  };

  // Check if user has specific role
  const hasRole = (role) => {
    return userProfile?.role === role;
  };

  // Check if user is admin (admin or root_admin)
  const isAdmin = () => {
    return ['admin', 'root_admin'].includes(userProfile?.role);
  };

  // Check if user is root admin
  const isRootAdmin = () => {
    return userProfile?.role === 'root_admin';
  };

  const contextValue = {
    // State
    user,
    userProfile,
    loading,
    error,

    // Authentication methods
    login,
    logout,

    // Utility methods
    getToken,
    refreshToken,
    apiRequest,

    // Permission checks
    hasPermission,
    hasRole,
    isAdmin,
    isRootAdmin,

    // Computed values
    isAuthenticated: !!user && !!userProfile,
    userName: userProfile?.profile?.firstName || userProfile?.email || 'User',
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
