import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import { HomePage } from './pages/home/home'
import BaseLayout from './components/layout/base-layout'
import Devices from './pages/devices/Orders'
import Reports from './pages/reports/report'
import RealTime from './pages/realtime/realtime'
import Login from './pages/login/login'

import { VendorList, KYCList, VendorProfile, KYCProfile, AddKYC, AddVendorForm } from './pages/Vendor'
import { Product, AddProduct } from './pages/Product'

import ProtectedRoutes from './helper/ProtectedRoutes'
import { Category, Subcategory, ChildrenCategory } from './pages/Category'

import Loader from './components/common/Loader'
import { Notification } from './pages/Notification'
import RouteChangeHandler from './lib/RouteChangeHandler'
import { ServiceTable, AddServiceForm, RequestedServiceTable, ServiceCard } from './pages/Service'
import { UserPage } from './pages/User'
import UserProfile from './features/users/components/UserProfile'
import { useDashboardStore } from './store/index'
import { useGlobalStore } from './store/store'
import { useEffect } from 'react'
import { Setting } from './pages/Setting'
import Transactions from './pages/Transactions'
import Order from './pages/Order'
import SingleOrderDetails from './features/Dashboard/Orders/modules/SingleOrderDetails'
import ServiceBookingTable from './features/Dashboard/Orders/modules/ServiceBooking'

import { Coupons, CouponForm } from './pages/Coupon'

const App = () => {
    const { loading } = useDashboardStore()
    const { fetchInitialData } = useGlobalStore()

    useEffect(() => {
        fetchInitialData()
    }, [])

    if (loading) {
        return <Loader />
    }

    return (
        <>
            <RouteChangeHandler />
            <Routes>
                <Route
                    path="/login"
                    element={<Login />}
                />
                <Route element={<ProtectedRoutes />}>
                    <Route element={<BaseLayout />}>
                        <Route
                            path="/"
                            element={<HomePage />}
                        />

                        <Route
                            path="/kyc/add"
                            element={<AddKYC />}
                        />
                        <Route
                            path="/kyc/edit/:id"
                            element={<AddKYC />}
                        />
                        <Route
                            path="/kyc"
                            element={<KYCList />}
                        />
                        <Route
                            path="/kyc/:id"
                            element={<KYCProfile />}
                        />
                        <Route
                            path="/vendorlist"
                            element={<VendorList />}
                        />
                        <Route
                            path="/vendor/:id"
                            element={<VendorProfile />}
                        />
                        <Route
                            path="/vendor/:id"
                            element={<VendorProfile />}
                        />
                        <Route
                            path="/vendor/add"
                            element={<AddVendorForm formType="vendor" />}
                        />
                        <Route
                            path="/vendor/edit/:id"
                            element={<AddVendorForm formType="vendor" />}
                        />
                        <Route
                            path="/vendor/:1/service/add"
                            element={<AddServiceForm />}
                        />

                        <Route
                            path="/users"
                            element={<UserPage />}
                        />
                        <Route
                            path="/users/:id"
                            element={<UserProfile />}
                        />

                        <Route
                            path="/notification"
                            element={<Notification />}
                        />
                        <Route
                            path="/orders"
                            element={<Order />}
                        />
                        <Route
                            path="/order/:id"
                            element={<SingleOrderDetails />}
                        />
                        <Route
                            path="/servicebookings"
                            element={<ServiceBookingTable />}
                        />
                        <Route
                            path="/reports"
                            element={<Reports />}
                        />
                        <Route
                            path="/real-time-monitoring"
                            element={<RealTime />}
                        />
                        <Route
                            path="/categories"
                            element={<Category />}
                        />
                        <Route
                            path="/categories/:categoryId"
                            element={<Subcategory />}
                        />
                        <Route
                            path="/categories/:categoryId/:subcategoryId"
                            element={<ChildrenCategory />}
                        />
                        <Route
                            path="/categories"
                            element={<Category />}
                        />
                        <Route
                            path="/products"
                            element={<Product />}
                        />
                        <Route
                            path="/product/:id"
                            element={<Product />}
                        />
                        <Route
                            path="/product/add"
                            element={<AddProduct />}
                        />
                        <Route
                            path="/product/edit/:id"
                            element={<AddProduct />}
                        />
                        <Route
                            path="/service/add"
                            element={<AddServiceForm />}
                        />
                        <Route
                            path="/services"
                            element={<ServiceTable />}
                        />
                        <Route
                            path="/services/requested"
                            element={<RequestedServiceTable />}
                        />
                        <Route
                            path="/services/:id"
                            element={<ServiceCard />}
                        />
                        <Route
                            path="/service/edit/:id"
                            element={<AddServiceForm />}
                        />
                        <Route
                            path="/settings"
                            element={<Setting />}
                        />
                        <Route
                            path="/transactions"
                            element={<Transactions />}
                        />
                        <Route
                            path="/coupons"
                            element={<Coupons />}
                        />
                        <Route
                            path="/coupon/add"
                            element={<CouponForm />}
                        />
                    </Route>
                </Route>
            </Routes>
        </>
    )
}

export default App
