import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      // retry: (failureCount, error) => {
      //   if (error.response?.status >= 400 && error.response?.status < 500) {
      //     return false;
      //   }
      //   return failureCount < 3;
      // },
      retry: false,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
    },
  },
});
