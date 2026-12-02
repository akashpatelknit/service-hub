import { Shield, Users, Calendar, TrendingUp } from 'lucide-react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';

import { LoginForm, useAuthStore } from '../../features/auth';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  if (isAuthenticated) return <Navigate to={from} replace />;

  return (
    <div className="min-h-screen w-full flex">
      {/* Left Panel - Professional Branding */}
      <div className="relative hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="relative flex flex-col justify-center px-12 py-16 text-white">
          <div className="max-w-md">
            <div className="inline-flex items-center px-4 py-2 bg-white bg-opacity-20 rounded-full text-sm font-medium backdrop-blur-sm mb-8">
              <Shield className="w-4 h-4 mr-2" />
              Admin Portal
            </div>

            <h1 className="text-4xl font-bold leading-tight mb-6">
              Manage Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
                Service Platform
              </span>
            </h1>

            <p className="text-lg text-blue-100 mb-8 leading-relaxed">
              Access powerful tools to oversee service providers, manage bookings, track performance metrics, and grow
              your marketplace efficiently.
            </p>

            <div className="space-y-4">
              <div className="flex items-center text-blue-100">
                <Users className="w-5 h-5 mr-3 text-orange-400" />
                <span>Manage 10,000+ Service Providers</span>
              </div>
              <div className="flex items-center text-blue-100">
                <Calendar className="w-5 h-5 mr-3 text-orange-400" />
                <span>Track Real-time Bookings</span>
              </div>
              <div className="flex items-center text-blue-100">
                <TrendingUp className="w-5 h-5 mr-3 text-orange-400" />
                <span>Advanced Analytics Dashboard</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-8 bg-gray-50">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src="/servicehub-logo.svg" alt="ServiceHub" width={'50%'} />
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Admin Portal</h2>
            <p className="text-gray-600">Sign in to access your dashboard</p>
          </div>

          {/* Form */}
          <div className="bg-white px-8 py-10 shadow-xl rounded-2xl border border-gray-100">
            <LoginForm onSuccess={() => navigate(from, { replace: true })} />

            {/* Security Notice */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-start">
                <Shield className="w-5 h-5 text-gray-400 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Secure Admin Access</p>
                  <p className="text-xs text-gray-500 mt-1">
                    This portal is protected with enterprise-grade security. All activities are monitored and logged.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
