import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

import { authApi } from '../services/auth.api';
import { authStore } from './useAuthStore';

// Doubles as the app's "is there a live session" bootstrap check: the access token is
// in-memory only, so a hard refresh loses it. This request goes out with no Authorization
// header, gets a 401, and the apiClient interceptor silently exchanges the httpOnly
// refresh cookie for a new access token and retries — only a truly expired/missing
// refresh cookie surfaces here as an error.
export const useCurrentAdmin = () => {
  const query = useQuery({
    queryKey: ['current-admin'],
    queryFn: authApi.getCurrentAdmin,
    retry: false,
    staleTime: Infinity,
  });

  // useQuery dropped onSuccess/onError in React Query v5 — side effects go through useEffect.
  useEffect(() => {
    if (query.isSuccess) {
      authStore.getState().setSession(query.data);
    }
  }, [query.isSuccess, query.data]);

  useEffect(() => {
    if (query.isError) {
      // A confirmed-unauthenticated case already clears the session via the
      // interceptor's forced logout; this just unblocks anything waiting on
      // isSessionChecked for transient failures (e.g. network errors).
      authStore.getState().setSessionChecked();
    }
  }, [query.isError]);

  return query;
};
