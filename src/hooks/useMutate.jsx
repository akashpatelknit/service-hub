import apiClient from '@/apis/client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';

export const useMutate = (method = 'POST', options = {}) => {
  const queryClient = useQueryClient();

  const mutationFn = async ({ endpoint, data }) => {
    const normalizedMethod = method.toLowerCase();

    if (normalizedMethod === 'delete') {
      const response = await apiClient.delete(endpoint, { data });
      return response;
    }

    const response = await apiClient[normalizedMethod](endpoint, data);
    return response;
  };

  return useMutation({
    mutationFn,
    onSuccess: (data, variables, context) => {
      if (options.refetchKeys) {
        // This will immediately refetch the queries
        const keys = Array.isArray(options.refetchKeys) ? options.refetchKeys : [options.refetchKeys];
        keys.forEach((key) => {
          queryClient.refetchQueries({ queryKey: [key] });
        });
      }

      // Or use both invalidate + refetch for better UX
      if (options.invalidateAndRefetch) {
        const keys = Array.isArray(options.invalidateAndRefetch)
          ? options.invalidateAndRefetch
          : [options.invalidateAndRefetch];
        keys.forEach((key) => {
          queryClient.invalidateQueries({ queryKey: [key] });
          queryClient.refetchQueries({ queryKey: [key] });
        });
      }

      if (typeof options.onSuccess === 'function') {
        options.onSuccess(data, variables, context);
      }
    },
    onError: (error, variables, context) => {
      message.error(error.message || 'Something went wrong!');
      if (typeof options.onError === 'function') {
        options.onError(error, variables, context);
      }
    },
  });
};
