import { Outlet } from 'react-router-dom'
import Header from '../common/header/header'
import Sidebar from '../common/sidebar/attendence-sidebar'

const AttendenceLayout = () => {
    return (
        <div>
            <Sidebar />
            <div className="ml-20 min-h-screen">
                <Header />
                <div className="p-5">
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default AttendenceLayout
