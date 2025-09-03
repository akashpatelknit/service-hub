import { Navigate, Outlet, useLocation } from 'react-router-dom';
import Loader from '../components/common/Loader';
import { useAuth } from '../context/AuthContext';

const ProtectedRoutes = ({ fallbackPath = '/login' }) => {
  const { isAuthenticated, loading, user } = useAuth();
  const location = useLocation();

  // Show loader while authentication is being checked
  if (loading) {
    return <Loader />;
  }

  // Additional check: if we have a token but no user yet, keep loading
  const token = localStorage.getItem('accessToken');
  if (token && !user) {
    return <Loader />;
  }

  // Only redirect to login if we're sure there's no authentication
  if (!isAuthenticated && !token) {
    return <Navigate to={fallbackPath} state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;
