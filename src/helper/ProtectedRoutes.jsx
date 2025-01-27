import { Navigate, Outlet, useLocation } from 'react-router-dom'

import Loader from '../components/common/Loader'
import { useEffect, useState } from 'react'

const ProtectedRoutes = () => {
    // if (!isAuthenticated) {
    //     return <Navigate to="/login" />
    // }

    return <Outlet />
}

export default ProtectedRoutes
