// Mirrors service-hub-backend/src/features/auth/constants — kept in sync manually since
// the admin dashboard is a separate package from the backend.
export const ROLES = {
  USER: 'user',
  VENDOR: 'vendor',
  ADMIN: 'admin',
};

export const ADMIN_SUB_ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  SUPPORT: 'SUPPORT',
  FINANCE: 'FINANCE',
  OPS: 'OPS',
};

export const PERMISSION_RESOURCES = {
  USERS: 'users',
  VENDORS: 'vendors',
  KYC: 'kyc',
  BOOKINGS: 'bookings',
  ORDERS: 'orders',
  WALLETS: 'wallets',
  REPORTS: 'reports',
  SETTINGS: 'settings',
  ADMINS: 'admins',
};

export const PERMISSION_ACTIONS = {
  READ: 'READ',
  CREATE: 'CREATE',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE',
  BLOCK: 'BLOCK',
  APPROVE: 'APPROVE',
  REJECT: 'REJECT',
  EXPORT: 'EXPORT',
};

export const hasRole = (userRole, allowedRoles) => {
  if (!allowedRoles || allowedRoles.length === 0) return true;
  return allowedRoles.includes(userRole);
};

// SUPER_ADMIN always passes a sub-role check — it's the unrestricted admin sub-role.
export const hasSubRole = (userSubRole, allowedSubRoles) => {
  if (!allowedSubRoles || allowedSubRoles.length === 0) return true;
  if (userSubRole === ADMIN_SUB_ROLES.SUPER_ADMIN) return true;
  return allowedSubRoles.includes(userSubRole);
};

// `permissions` is a { [resource]: action[] } map — the same shape the backend attaches
// to GET /auth/admin/me from ADMIN_SUB_ROLE_PERMISSIONS[subRole]. A single { resource,
// action } pair per route mirrors checkPermission(resource, action)'s server-side check.
export const hasPermission = (permissions = {}, required) => {
  if (!required) return true;
  return Boolean(permissions[required.resource]?.includes(required.action));
};

// Single gate used by ProtectedRoute: pass the logged-in admin's role/subRole/permissions
// and the route's requirements ({ roles, subRoles, permission }, each optional).
export const canAccess = ({ role, subRole, permissions } = {}, { roles, subRoles, permission } = {}) =>
  hasRole(role, roles) && hasSubRole(subRole, subRoles) && hasPermission(permissions, permission);
