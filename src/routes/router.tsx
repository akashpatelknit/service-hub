import { createRouter } from '@tanstack/react-router';
import { Route as RootRoute } from './__root';
import { Route as IndexRoute } from './index';
import { Route as LoginRoute } from './login';
import { Route as RegisterRoute } from './register';
import { Route as KycSubmitRoute } from './kyc.submit';
import { Route as KycPendingRoute } from './kyc.pending';
import { Route as KycRejectedRoute } from './kyc.rejected';
import { Route as JobsListRoute } from './app.jobs.index';
import { Route as JobDetailRoute } from './app.jobs.$orderNumber';
import { Route as WalletRoute } from './app.wallet';
import { Route as ProfileRoute } from './app.profile';

const routeTree = RootRoute.addChildren([
  IndexRoute,
  LoginRoute,
  RegisterRoute,
  KycSubmitRoute,
  KycPendingRoute,
  KycRejectedRoute,
  JobsListRoute,
  JobDetailRoute,
  WalletRoute,
  ProfileRoute,
]);

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  scrollRestoration: true,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
