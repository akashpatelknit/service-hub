import { createRouter } from '@tanstack/react-router';
import { Route as RootRoute } from './__root';
import { Route as IndexRoute } from './index';
import { Route as LoginRoute } from './login';
import { Route as RegisterRoute } from './register';
import { Route as KycSubmitRoute } from './kyc.submit';
import { Route as KycPendingRoute } from './kyc.pending';
import { Route as KycRejectedRoute } from './kyc.rejected';
import { Route as HomeRoute } from './app.index';
import { Route as RequestsListRoute } from './app.requests.index';
import { Route as BookingsListRoute } from './app.bookings.index';
import { Route as BookingDetailRoute } from './app.bookings.$orderNumber';
import { Route as ServicesListRoute } from './app.services.index';
import { Route as NewServiceRoute } from './app.services.new';
import { Route as EditServiceRoute } from './app.services.$id.edit';
import { Route as EarningsRoute } from './app.earnings';
import { Route as ProfileRoute } from './app.profile';

const routeTree = RootRoute.addChildren([
  IndexRoute,
  LoginRoute,
  RegisterRoute,
  KycSubmitRoute,
  KycPendingRoute,
  KycRejectedRoute,
  HomeRoute,
  RequestsListRoute,
  BookingsListRoute,
  BookingDetailRoute,
  ServicesListRoute,
  NewServiceRoute,
  EditServiceRoute,
  EarningsRoute,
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
