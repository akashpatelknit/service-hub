import apiClient from '@/apis/client';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useMutate = (method = 'POST', options = {}) => {
  const queryClient = useQueryClient();

  const mutationFn = async ({ endpoint, data }) => {
    const normalizedMethod = method.toLowerCase();

    console.log(('invalidateKeys:', options.invalidateKeys));
    if (normalizedMethod === 'delete') {
      // DELETE request typically sends data in the `config` object
      const response = await apiClient.delete(endpoint, { data });
      return response;
    }

    const response = await apiClient[normalizedMethod](endpoint, data);
    return response;
  };

  return useMutation({
    mutationFn,
    onSuccess: (data, variables, context) => {
      if (options.invalidateKeys) {
        queryClient.invalidateQueries({
          queryKey: Array.isArray(options.invalidateKeys) ? options.invalidateKeys : [options.invalidateKeys],
        });
      }

      // Custom success handler
      if (typeof options.onSuccess === 'function') {
        options.onSuccess(data, variables, context);
      }
    },
    onError: (error, variables, context) => {
      if (typeof options.onError === 'function') {
        options.onError(error, variables, context);
      } else {
        console.error('Mutation error:', error);
      }
    },
  });
};
