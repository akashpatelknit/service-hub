import { Outlet } from 'react-router-dom'
import Header from '../common/header/header'
import Sidebar from '../common/sidebar/main-sidebar'
import useStore from '../../store/store'
import Loader from '../common/Loader'

const BaseLayout = () => {
    const { loading, isAuthenticated } = useStore()

    if (loading) {
        return <Loader />
    }
    return (
        <div>
            <Sidebar />
            <div className="ml-[226px]">
                <Header />
                <div className="mt-[70px] pl-5 pt-4 pr-2">
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default BaseLayout
