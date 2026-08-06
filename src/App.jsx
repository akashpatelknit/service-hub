import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/home/home';
import BaseLayout from './components/layout/base-layout';
import Reports from './pages/reports/report';
import RealTime from './pages/realtime/realtime';
import Login from './pages/login/login';

import { VendorList, VendorProfile, KYCProfile, AddKYC, AddVendorForm } from './pages/Vendor';

import { ProtectedRoute, useCurrentAdmin } from './features/auth';

import { Notification } from './pages/Notification';
import Customers from './pages/Customers';

import Transactions from './pages/Transactions';

import { ServiceOrdersScreen, ProductOrdersScreen, OrderDetailScreen } from './features/order-management';
import { ProductScreen, ProductCategoryScreen } from './features/product-catalog';
import { PaymentsScreen, PaymentDetailScreen } from './features/payment-management';
import { VendorKYCList } from './pages/kyc/Kycs';
import { WalletDetails, WalletTable } from './pages/Wallet';
import { BankAccountDetails, BankAccountTable } from './pages/BankAccount';
import Chat from './pages/Chat';
import Banner from '@/pages/Banner';
import Coupons from '@/pages/Coupons';
import UserDetailsPage from '@/components/user/UserDetailsPage';
import Category from '@/pages/Category';
import Membership from '@/pages/Membership';
import Plans from '@/pages/Plans';
import AddOns from '@/pages/AddOns';
import Service from '@/pages/Service';
import ServiceGroup from '@/pages/ServiceGroup';
import SubCategory from '@/pages/SubCategory';
import VendorServiceRequests from '@/pages/VendorServiceRequests';
import Setting from '@/pages/Setting';
import Withdrawal from '@/pages/Withdrawal';
import Admin from '@/pages/Admin';
import Calculator from '@/pages/Calculator';
import DesignPreview from '@/pages/DesignPreview';
import DesignPreviewLive from '@/pages/DesignPreviewLive';
const App = () => {
  // Kicks off the session bootstrap check on load (see useCurrentAdmin) — this is what
  // flips isSessionChecked so ProtectedRoute can stop showing its loader.
  useCurrentAdmin();

  return (
    <>
      {/* <RouteChangeHandler /> */}
      <Routes>
        <Route path="/login" element={<Login />} />
        {/* Scratch/unauthenticated route for design-system review — see DesignPreview.jsx */}
        <Route path="/design-preview" element={<DesignPreview />} />
        <Route path="/design-preview/live" element={<DesignPreviewLive />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<BaseLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/admins" element={<Admin />} />
            {/* // Vendor Kyc Related Routes - KYC MANAGEMENT  */}
            <Route path="/kyc" element={<VendorKYCList />} />
            <Route path="/kyc/add" element={<AddKYC />} />
            <Route path="/kyc/edit/:id" element={<AddKYC />} />
            <Route path="/kyc/:id" element={<KYCProfile />} />
            {/* // Vendor Related Routes - VENDOR MANAGEMENT  */}
            <Route path="/vendors" element={<VendorList />} />
            <Route path="/vendor/:id" element={<VendorProfile />} />
            <Route path="/vendors/add" element={<AddVendorForm formType="vendor" />} />
            <Route path="/vendors/edit/:id" element={<AddVendorForm formType="vendor" />} />
            {/* <Route path="/vendors/:1/service/add" element={<AddServiceForm />} /> */}
            {/* // User Related Routes - USER MANAGEMENT  */}
            <Route path="/users" element={<Customers />} />
            <Route path="/users/:id" element={<UserDetailsPage />} />
            <Route path="/notification" element={<Notification />} />
            {/* // Product Orders (ProductOrder) — fully migrated to the design system.
                /order/:id (singular, legacy) is gone; detail now lives at /orders/:id */}
            <Route path="/orders" element={<ProductOrdersScreen />} />
            <Route path="/orders/:id" element={<OrderDetailScreen />} />
            {/* // Service Bookings (ServiceOrder) — the 5 old status sub-routes are
                collapsed into one /bookings route + the table's status filter */}
            <Route path="/bookings" element={<ServiceOrdersScreen />} />
            <Route path="/bookings/:id" element={<OrderDetailScreen />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/real-time-monitoring" element={<RealTime />} />
            {/* // Service Catalog Routes - CATEGORY -> SUBCATEGORY -> SERVICE GROUP hierarchy,
                plus flat Services (leaf-level "templates") and Vendor Requests management */}
            <Route path="/categories" element={<Category />} />
            <Route path="/categories/:categoryId" element={<SubCategory />} />
            <Route path="/categories/:categoryId/:subcategoryId" element={<ServiceGroup />} />
            <Route path="/services" element={<Service />} />
            <Route path="/vendor-service-requests" element={<VendorServiceRequests />} />
            {/* // Product Routes - PRODUCT MANAGEMENT — fully migrated to the design
                system (list + create/edit drawer, same shape as Categories/Services;
                no detail page, matching that convention). /products/:id (legacy
                detail page, dead API calls) is gone along with it. Products have
                their own dedicated ProductCategory system, separate from the service
                catalog's categories — see /products/categories below. */}
            <Route path="/products" element={<ProductScreen />} />
            <Route path="/products/categories" element={<ProductCategoryScreen />} />
            <Route path="/settings" element={<Setting />} />
            {/* // Payments — reconciles ServiceOrder + ProductOrder as ONE transaction
                when a single checkout produces both (they share one paymentId). This
                is distinct from /transactions/payments below (general ledger view),
                which is untouched. */}
            <Route path="/payments" element={<PaymentsScreen />} />
            <Route path="/payments/:id" element={<PaymentDetailScreen />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/transactions/payments" element={<Transactions />} />
            <Route path="/transactions/refunds" element={<Transactions />} />
            <Route path="/transactions/analytics" element={<Transactions />} />
            {/* // Financial Management Routes - WALLET MANAGEMENT */}
            <Route path="/wallets" element={<WalletTable walletType="all" />} />,
            {/* <Route path="/wallets/users" element={<WalletTable walletType="User" />} />, */}
            <Route path="/wallets/vendors" element={<WalletTable walletType="Vendor" />} />,
            <Route path="/wallets/admins" element={<WalletTable walletType="Admin" />} />,
            <Route path="/wallets/frozen" element={<WalletTable walletType="frozen" />} />,
            <Route path="/wallets/:id" element={<WalletDetails />} />,
            <Route path="/withdrawals" element={<Withdrawal />} />,
            {/* // Financial Management Routes - BANK ACCOUNT MANAGEMENT */}
            <Route path="/bank-accounts" element={<BankAccountTable accountType="all" />} />,
            <Route path="/bank-accounts/pending" element={<BankAccountTable accountType="pending" />} />,
            <Route path="/bank-accounts/verified" element={<BankAccountTable accountType="verified" />} />,
            <Route path="/bank-accounts/rejected" element={<BankAccountTable accountType="rejected" />} />,
            <Route path="/bank-accounts/primary" element={<BankAccountTable accountType="primary" />} />,
            <Route path="/bank-accounts/:id" element={<BankAccountDetails />} />,
            <Route path="/banner" element={<Banner />} />,
            {/* Chat Management Routes -   CHAT  MANAGEMENT****************************/}
            <Route path="/chats" element={<Chat />} />,
            {/* // Coupon Management Routes - COUPON MANAGEMENT ****************/}
            <Route path="/coupons" element={<Coupons type="active" />} />
            {/* <Route path="/coupons/expired" element={<Coupons type="expired" />} /> */}
            {/* <Route path="/coupon/add" element={<CouponForm />} /> */}
            {/* Membership Management Routes -   Membership  MANAGEMENT****************************/}
            <Route path="/membership/user" element={<Membership type="user" />} />
            <Route path="/membership/vendor" element={<Membership type="vendor" />} />
            <Route path="/membership/plans" element={<Plans />} />
            <Route path="/calculator-leads" element={<Calculator />} />
            {/* AddOns Management Routes -   ADDONS  MANAGEMENT****************************/}
            <Route path="/addons" element={<AddOns />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
};

export default App;
