import { Outlet } from 'react-router-dom'
import Header from '../common/header/header'
import Sidebar from '../common/sidebar/main-sidebar'

const BaseLayout = () => {
    return (
        <div>
            <Sidebar />
            <div className="ml-[226px] min-h-screen">
                <Header />
                <div className="p-5">
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default BaseLayout
