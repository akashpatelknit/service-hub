import { useMutation, useQueryClient } from '@tanstack/react-query';

import { authService } from '../../apis';
import { authStore } from '../../store';

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.login,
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

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.logout,
    onSettled: () => {
      // Drop local session even if the network call failed — staying logged in
      // client-side while the server thinks otherwise is worse than the reverse.
      authStore.getState().clearSession();
      queryClient.clear();
    },
  });
};
