import { useMutation, useQueryClient } from '@tanstack/react-query';

import { authApi } from '../services/auth.api';
import { authStore } from './useAuthStore';

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (session) => {
      authStore.getState().setSession(session);
      queryClient.setQueryData(['current-admin'], session);
    },
    onError: (error) => {
      authStore.getState().clearSession();
      console.error('Login failed:', error);
    },
  });
};
