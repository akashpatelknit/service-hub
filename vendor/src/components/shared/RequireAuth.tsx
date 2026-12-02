import type { ReactNode } from 'react';
import { useRequireAuth } from '@/hooks/useAuthGuard';

interface RequireAuthProps {
  /** Path to return to after login — passed straight to useRequireAuth/the login route's returnTo search param. */
  returnTo: string;
  children: ReactNode;
}

/** Thin wrapper around useRequireAuth so gated pages don't each repeat the isChecking/isAuthenticated boilerplate. */
export function RequireAuth({ returnTo, children }: RequireAuthProps) {
  const { isChecking, isAuthenticated } = useRequireAuth(returnTo);

  if (isChecking || !isAuthenticated) {
    return <div className="flex min-h-svh items-center justify-center px-4 text-center text-sm text-ink-secondary">Checking your session…</div>;
  }

  return <>{children}</>;
}
