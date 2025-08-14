import { Navigate, Outlet, useLocation } from 'react-router-dom';

import Loader from '../components/common/Loader';
import { useAuth } from '../context/AuthContext';

const ProtectedRoutes = ({ fallbackPath = '/login' }) => {
  const { isAuthenticated, loading, userProfile, hasRole, hasPermission } = useAuth();
  const location = useLocation();

  console.log('isAuthenticated', isAuthenticated, loading);

  if (loading) {
    return <Loader />;
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to={fallbackPath} state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;
