import React from "react";
import { Navigate, Outlet, useSearchParams } from "react-router-dom";

const ProtectedRoutes = () => {
  const searchParams = useSearchParams();

  const isLoggedIn = localStorage.getItem("token");

  // if (!isLoggedIn) {
  //   return <Navigate to="/login" />;
  // }

  return <Outlet />;
};

export default ProtectedRoutes;
