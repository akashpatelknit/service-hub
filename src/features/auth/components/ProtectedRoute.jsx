import PropTypes from 'prop-types';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { useAuthStore } from '../hooks/useAuthStore';
import { canAccess } from '../services/permissions';
import SessionLoader from './SessionLoader';

// Layout-route guard. Used bare (`<ProtectedRoute />`) to require only authentication,
// e.g. wrapping the whole authenticated app shell. Nest a second one with `roles` /
// `subRoles` / `permission` around a route group to further restrict it:
//
//   <Route element={<ProtectedRoute />}>
//     <Route element={<BaseLayout />}>
//       <Route path="/vendors" element={<Vendors />} />
//       <Route
//         element={
//           <ProtectedRoute
//             subRoles={[ADMIN_SUB_ROLES.FINANCE, ADMIN_SUB_ROLES.SUPER_ADMIN]}
//             permission={{ resource: PERMISSION_RESOURCES.WALLETS, action: PERMISSION_ACTIONS.READ }}
//           />
//         }
//       >
//         <Route path="/wallets" element={<Wallets />} />
//       </Route>
//     </Route>
//   </Route>
const ProtectedRoute = ({ roles, subRoles, permission, fallbackPath = '/login', unauthorizedPath = '/' }) => {
  const { isAuthenticated, isSessionChecked, role, subRole, permissions } = useAuthStore();
  const location = useLocation();

  if (!isSessionChecked) return <SessionLoader />;

  if (!isAuthenticated) {
    return <Navigate to={fallbackPath} state={{ from: location }} replace />;
  }

  if (!canAccess({ role, subRole, permissions }, { roles, subRoles, permission })) {
    return <Navigate to={unauthorizedPath} replace />;
  }

  return <Outlet />;
};

ProtectedRoute.propTypes = {
  roles: PropTypes.arrayOf(PropTypes.string),
  subRoles: PropTypes.arrayOf(PropTypes.string),
  permission: PropTypes.shape({
    resource: PropTypes.string.isRequired,
    action: PropTypes.string.isRequired,
  }),
  fallbackPath: PropTypes.string,
  unauthorizedPath: PropTypes.string,
};

export default ProtectedRoute;
