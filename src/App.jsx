import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import { HomePage } from './pages/home/home'
import Users from './pages/users/user'
import BaseLayout from './components/layout/base-layout'
import Devices from './pages/devices/Orders'
import Reports from './pages/reports/report'
import RealTime from './pages/realtime/realtime'
import Login from './pages/login/login'

import VendorList from './pages/vendor/VendorList'
import KYCList from './pages/vendor/KYCList'
import VendorProfile from './pages/vendor/components/VendorProfile'
import KYCProfile from './pages/vendor/components/KYCProfile'
import AddVendorForm from './pages/vendor/components/AddVendor'
import AddServiceForm from './pages/vendor/components/AddServiceForm'
import ProtectedRoutes from './helper/ProtectedRoutes'
import ServiceCategory from './components/services/ServiceCategory'
import Product from './pages/product'
import UserProfile from './pages/users/components/UserProfile'
import AddProduct from './features/product/AddProduct'
import useStore from './store/store'
import { useEffect } from 'react'
import Loader from './components/common/Loader'
import { Notification } from './pages/Notification'
import RouteChangeHandler from './lib/RouteChangeHandler'

const App = () => {
    const navigate = useNavigate()
    const { fetchServiceCategories, fetchAdmin, isAuthenticated, loading } = useStore()

    // useEffect(() => {
    //     if (isAuthenticated) {
    //         navigate('/')
    //     } else {
    //         navigate('/login')
    //     }
    // }, [isAuthenticated])

    // useEffect(() => {
    //     fetchServiceCategories()
    //     fetchAdmin()
    // }, [])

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
                            element={<AddVendorForm />}
                        />
                        <Route
                            path="/kyc/edit/:id"
                            element={<AddVendorForm />}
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
                            element={<AddVendorForm />}
                        />
                        <Route
                            path="/vendor/:1/service/add"
                            element={<AddServiceForm />}
                        />

                        <Route
                            path="/users"
                            element={<Users />}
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
                            element={<Devices />}
                        />
                        <Route
                            path="/servicebookings"
                            element={<Devices />}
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
                            path="/servicecategory"
                            element={<ServiceCategory />}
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
                    </Route>
                </Route>
            </Routes>
        </>
    )
}

export default App
