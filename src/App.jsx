import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import HomePage from './pages/home/home';
import BaseLayout from './components/layout/base-layout';
import Reports from './pages/reports/report';
import RealTime from './pages/realtime/realtime';
import Login from './pages/login/login';

import { VendorList, VendorProfile, KYCProfile, AddKYC, AddVendorForm } from './pages/Vendor';
import { Product, AddProduct, EditProduct } from './pages/Product';

import ProtectedRoutes from './helper/ProtectedRoutes';
import { Category, Subcategory, ChildrenCategory } from './pages/Category';

import Loader from './components/common/Loader';
import { Notification } from './pages/Notification';
import RouteChangeHandler from './lib/RouteChangeHandler';
import { Service, AddServiceForm, RequestedServiceTable, ServiceCard } from './pages/Service';
import { UserDetailsPage, UserPage, UsersTable } from './pages/User';
import { useDashboardStore } from './store/index';
import { useGlobalStore } from './store/store';
import { useEffect } from 'react';
import { Setting } from './pages/Setting';
import Transactions from './pages/Transactions';
import Order from './pages/Order';
import ServiceBookingTable from './features/Dashboard/Orders/modules/ServiceBooking';

import { Coupons, CouponForm } from './pages/Coupon';
import OrderDetail from './features/Dashboard/Orders/modules/OrderDetail';
import ProductInfo from './components/product/ProductInfo';
import CreateServiceTemplate from './components/services/CreateServiceTemplate';
import AvailableService from './features/services/modules/AvailableService';
import RequestedService from './features/services/modules/RequestedService';
import RequestedServiceProfile from './components/services/RequestedServiceProfile';
import { VendorKYCList } from './pages/kyc/Kycs';
import ServiceTemplateDetails from './components/services/ServiceTemplateDetails';
import VendorServicePage from './components/services/VendorServicePage';
import { WalletDetails, WalletTable } from './pages/Wallet';
import { BankAccountDetails, BankAccountTable } from './pages/BankAccount';
import BankAccountDetails1 from './pages/Test';

const App = () => {
  const { loading } = useDashboardStore();
  const { fetchInitialData } = useGlobalStore();

  useEffect(() => {
    fetchInitialData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <RouteChangeHandler />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoutes />}>
          <Route element={<BaseLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/test" element={<BankAccountDetails1 />} />
            <Route path="/kyc/add" element={<AddKYC />} />
            <Route path="/kyc/edit/:id" element={<AddKYC />} />
            <Route path="/kyc" element={<VendorKYCList />} />
            <Route path="/kyc/:id" element={<KYCProfile />} />
            <Route path="/vendors" element={<VendorList />} />
            <Route path="/vendors/:id" element={<VendorProfile />} />
            <Route path="/vendors/add" element={<AddVendorForm formType="vendor" />} />
            <Route path="/vendors/edit/:id" element={<AddVendorForm formType="vendor" />} />
            <Route path="/vendors/:1/service/add" element={<AddServiceForm />} />
            {/* // User Related Routes - USER MANAGEMENT  */}
            <Route path="/users" element={<UsersTable />} />
            <Route path="/users/:id" element={<UserDetailsPage />} />
            <Route path="/notification" element={<Notification />} />
            <Route path="/orders" element={<Order />} />
            <Route path="/order/:id" element={<OrderDetail />} />
            {/* // Service Booking */}
            <Route path="/servicebookings" element={<ServiceBookingTable bookingType="all" />} />
            <Route path="/bookings/active" element={<ServiceBookingTable bookingType="active" />} />,
            <Route path="/bookings/ongoing" element={<ServiceBookingTable bookingType="ongoing" />} />,
            <Route path="/bookings/completed" element={<ServiceBookingTable bookingType="completed" />} />,
            <Route path="/bookings/cancelled" element={<ServiceBookingTable bookingType="cancelled" />} />,
            <Route path="/reports" element={<Reports />} />
            <Route path="/real-time-monitoring" element={<RealTime />} />
            {/* // Category Routes - CATEGOTY MANAGEMENT  */}
            <Route path="/categories" element={<Category />} />
            <Route path="/categories/:categoryId" element={<Subcategory />} />
            <Route path="/categories/:categoryId/:subcategoryId" element={<AvailableService />} />
            <Route path="/categories" element={<Category />} />
            {/* // Product  Routes - PRODUCT MANAGEMENT  */}
            <Route path="/products" element={<Product />} />
            <Route path="/products/:id" element={<ProductInfo />} />
            <Route path="/products/add" element={<AddProduct />} />
            <Route path="/products/edit/:id" element={<EditProduct />} />
            {/* // Service Templates  Routes - SERVICE TEMPLATES MANAGEMENT  */}
            <Route path="/service-template" element={<AvailableService />} />
            <Route path="/service-template/add" element={<CreateServiceTemplate type="add" />} />
            <Route path="/service-template/edit" element={<CreateServiceTemplate type="edit" />} />
            <Route path="/services" element={<Service />} />
            <Route path="/services/requested" element={<RequestedService />} />
            <Route path="/services/requested/:id" element={<RequestedServiceProfile />} />
            <Route path="/services/available/:id" element={<ServiceTemplateDetails />} />
            {/* // <Route path="/services/:id" element={<ServiceCard />} /> */}
            <Route path="/services/:id" element={<VendorServicePage />} />
            <Route path="/service/edit/:id" element={<AddServiceForm />} />
            <Route path="/settings" element={<Setting />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/transactions/payments" element={<Transactions />} />
            <Route path="/transactions/refunds" element={<Transactions />} />
            <Route path="/transactions/analytics" element={<Transactions />} />
            <Route path="/coupons" element={<Coupons />} />
            <Route path="/coupon/add" element={<CouponForm />} />
            {/* // Financial Management Routes - WALLET MANAGEMENT */}
            <Route path="/wallets" element={<WalletTable walletType="all" />} />,
            <Route path="/wallets/users" element={<WalletTable walletType="User" />} />,
            <Route path="/wallets/vendors" element={<WalletTable walletType="Vendor" />} />,
            <Route path="/wallets/admins" element={<WalletTable walletType="Admin" />} />,
            <Route path="/wallets/frozen" element={<WalletTable walletType="frozen" />} />,
            <Route path="/wallets/:id" element={<WalletDetails />} />,
            {/* // Financial Management Routes - BANK ACCOUNT MANAGEMENT */}
            <Route path="/bank-accounts" element={<BankAccountTable accountType="all" />} />,
            <Route path="/bank-accounts/pending" element={<BankAccountTable accountType="pending" />} />,
            <Route path="/bank-accounts/verified" element={<BankAccountTable accountType="verified" />} />,
            <Route path="/bank-accounts/rejected" element={<BankAccountTable accountType="rejected" />} />,
            <Route path="/bank-accounts/primary" element={<BankAccountTable accountType="primary" />} />,
            <Route path="/bank-accounts/:id" element={<BankAccountDetails />} />,
          </Route>
        </Route>
      </Routes>
    </>
  );
};

export default App;
