import { Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/home/home";
import Setting from "./pages/setting/setting";
import Users from "./pages/users/user";
import BaseLayout from "./components/layout/base-layout";
import Devices from "./pages/devices/Orders";
import Reports from "./pages/reports/report";
import RealTime from "./pages/realtime/realtime";
import Shift from "./pages/shift/shift";
import Login from "./pages/login/login";
import Signup from "./pages/signup/signup";
import AttendenceLayout from "./components/layout/attendence-layout";
import VendorList from "./pages/vendor/VendorList";
import KYCList from "./pages/vendor/KYCList";
import VendorProfile from "./pages/vendor/helper/VendorProfile";
import KYCProfile from "./pages/vendor/helper/KYCProfile";
import ProductList from "./pages/vendor/helper/ProductList";
import AddVendorForm from "./pages/vendor/helper/AddVendor";
import AddServiceForm from "./pages/vendor/components/AddServiceForm";
import ProtectedRoutes from "./helper/ProtectedRoutes";
import ServiceCategory from "./components/services/ServiceCategory";
import Notification from "./pages/notification/Notification";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        {/* <Route path="/signup" element={<Signup />} /> */}
        <Route element={<ProtectedRoutes />}>
          <Route element={<BaseLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/kyc/add" element={<AddVendorForm />} />
            <Route path="/kyc/edit/:id" element={<AddVendorForm />} />
            <Route path="/kyc" element={<KYCList />} />
            <Route path="/kyc/:id" element={<KYCProfile />} />
            <Route path="/vendorlist" element={<VendorList />} />
            <Route path="/vendor/:id" element={<VendorProfile />} />
            <Route path="/vendor/:id" element={<VendorProfile />} />
            <Route path="/vendor/add" element={<AddVendorForm />} />
            <Route path="/vendor/:1/service/add" element={<AddServiceForm />} />
            <Route path="/users" element={<Users />} />
            <Route path="/notification" element={<Notification />} />
            <Route path="/orders" element={<Devices />} />
            <Route path="/servicebookings" element={<Devices />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/real-time-monitoring" element={<RealTime />} />
            <Route path="/servicecategory" element={<ServiceCategory />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
};

export default App;
