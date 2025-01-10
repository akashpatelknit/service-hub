import { Navigate, Outlet } from 'react-router-dom'
import useStore from '../store/store'
import { useEffect } from 'react'

const ProtectedRoutes = () => {
    const isLoggedIn = localStorage.getItem('token')
    const { fetchServiceCategories } = useStore()

    useEffect(() => {
        fetchServiceCategories()
    }, [])

    if (!isLoggedIn) {
        return <Navigate to="/login" />
    }

    return <Outlet />
}

export default ProtectedRoutes
