import apiClient from '@/apis/client';
import { useQuery } from '@tanstack/react-query';

export const useDataFetch = (endpoint, options = {}) => {
  const { params, invalidateKey, enabled = true, onSuccess, onError, ...restOptions } = options;

  const fetcher = async () => {
    const config = params ? { params } : {};
    const response = await apiClient.get(endpoint, config);
    return response.data;
  };

  // Create query key that includes params for better caching
  const queryKey = params ? [endpoint, params, invalidateKey] : [endpoint, invalidateKey];

  return useQuery({
    queryKey,
    queryFn: fetcher,
    enabled,
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
    retry: (failureCount, error) => {
      if (error.response?.status >= 400 && error.response?.status < 500) {
        return false;
      }
      return failureCount < 3;
    },
    onSuccess,
    onError,
    ...restOptions,
  });
};
