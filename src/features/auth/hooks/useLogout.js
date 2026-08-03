import { useMutation, useQueryClient } from '@tanstack/react-query';

import { authApi } from '../services/auth.api';
import { authStore } from './useAuthStore';

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.logout,
    onSettled: () => {
      // Drop local session even if the network call failed — staying logged in
      // client-side while the server thinks otherwise is worse than the reverse.
      authStore.getState().clearSession();
      queryClient.clear();
    },
  });
};
