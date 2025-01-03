import { Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/home/home";
import Setting from "./pages/setting/setting";
import Users from "./pages/users/user";
import BaseLayout from "./components/layout/base-layout";
import Devices from "./pages/devices/Orders";
import Reports from "./pages/reports/report";
import Alert from "./pages/alert/alert";
import RealTime from "./pages/realtime/realtime";
import Shift from "./pages/shift/shift";
import Login from "./pages/login/login";
import Signup from "./pages/signup/signup";
import Files from "./pages/files/file";
import AttendenceLayout from "./components/layout/attendence-layout";
import VendorList from "./pages/vendor/VendorList";
import KYCList from "./pages/vendor/KYCList";
import VendorProfile from "./pages/vendor/helper/VendorProfile";
import KYCProfile from "./pages/vendor/helper/KYCProfile";
import ProductList from "./pages/vendor/helper/ProductList";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route element={<BaseLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/kyclist" element={<KYCList />} />
          <Route path="/kyclist/:id" element={<KYCProfile />} />
          <Route path="/vendorlist" element={<VendorList />} />
          <Route path="/vendor/:id" element={<VendorProfile />} />
          <Route path="/vendor/:id/products" element={<ProductList />} />
          <Route path="/users" element={<Users />} />
          <Route path="/orders" element={<Devices />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/alerts" element={<Alert />} />
          <Route path="/real-time-monitoring" element={<RealTime />} />
          <Route path="/settings" element={<Setting />} />
          <Route path="/shifts" element={<Shift />} />
        </Route>
        <Route element={<AttendenceLayout />}>
          <Route path="/attendence" element={<HomePage />} />
          <Route path="/files" element={<Files />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
