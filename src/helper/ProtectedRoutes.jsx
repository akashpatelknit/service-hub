import { Navigate, Outlet, useLocation } from 'react-router-dom'
import useStore from '../store/store'

import Loader from '../components/common/Loader'
import { useEffect, useState } from 'react'

const ProtectedRoutes = () => {
    const { loading, isAuthenticated } = useStore()

    // if (!isAuthenticated) {
    //     return <Navigate to="/login" />
    // }

    return <Outlet />
}

export default ProtectedRoutes
