import { useEffect } from 'react';
import { type QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authApi } from '@/api/auth';
import type { LoginPayload, ResetPasswordPayload, SignupPayload, UpdateVendorProfilePayload } from '@/api/types';
import { queryKeys } from '@/lib/queryKeys';
import { useAuthStore } from '@/store/authStore';

/**
 * Boot-time session check. No access token survives a page reload (see
 * authStore.ts), so this is how a returning logged-in vendor gets their session
 * back: GET /auth/vendor/me runs with only the httpOnly refresh cookie available,
 * 401s, api/client.ts's interceptor transparently refreshes, and this retries and
 * succeeds. Ported from service-hub-customer's useAuthQueries.ts.
 */
export function useMe() {
  const query = useQuery({
    queryKey: queryKeys.auth.me(),
    queryFn: authApi.me,
    retry: false,
  });

  const setVendor = useAuthStore((state) => state.setVendor);
  const setInitialized = useAuthStore((state) => state.setInitialized);

  useEffect(() => {
    if (query.isSuccess) {
      setVendor(query.data);
      setInitialized();
    } else if (query.isError) {
      setVendor(null);
      setInitialized();
    }
  }, [query.isSuccess, query.isError, query.data, setVendor, setInitialized]);

  return query;
}

/**
 * Runs after both login and signup: stores the session, then fetches the profile
 * (neither endpoint returns it).
 *
 * Cancels the boot-time `useMe()` query first: if that query is still in flight
 * (e.g. its first request paid a cold-start penalty) it would otherwise settle with
 * `isError` *after* this function sets the real session, and `useMe()`'s effect
 * would clobber it back to `null`.
 */
async function establishSession(tokens: { accessToken: string; refreshToken: string }, queryClient: QueryClient) {
  await queryClient.cancelQueries({ queryKey: queryKeys.auth.me() });

  useAuthStore.getState().setTokens(tokens.accessToken, tokens.refreshToken);

  const vendor = await queryClient.fetchQuery({ queryKey: queryKeys.auth.me(), queryFn: authApi.me });
  useAuthStore.getState().setVendor(vendor);
  useAuthStore.getState().setInitialized();
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: LoginPayload) => authApi.login(payload),
    onSuccess: (tokens) => establishSession(tokens, queryClient),
  });
}

export function useRegister() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: SignupPayload) => authApi.signup(payload),
    onSuccess: (tokens) => establishSession(tokens, queryClient),
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      useAuthStore.getState().clearSession();
      queryClient.clear();
    },
  });
}

/** PATCH /auth/vendor/change-password clears cookies server-side and requires re-login — mirrors useLogout's local cleanup. */
export function useChangePassword() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ oldPassword, newPassword }: { oldPassword: string; newPassword: string }) =>
      authApi.changePassword(oldPassword, newPassword),
    onSuccess: () => {
      useAuthStore.getState().clearSession();
      queryClient.clear();
    },
  });
}

/** Updates the real Vendor fields (name/email/phone/dob/purpose/serviceRadius/isAvailable) and syncs the result into both the auth store and the `me` query cache. */
export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateVendorProfilePayload) => authApi.updateMe(payload),
    onSuccess: (vendor) => {
      useAuthStore.getState().setVendor(vendor);
      queryClient.setQueryData(queryKeys.auth.me(), vendor);
    },
  });
}

export function useForgotPassword() {
  return useMutation({ mutationFn: (email: string) => authApi.forgotPassword(email) });
}

export function useResetPassword() {
  return useMutation({ mutationFn: (payload: ResetPasswordPayload) => authApi.resetPassword(payload) });
}
