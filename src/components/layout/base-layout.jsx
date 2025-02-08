import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import Header from '../common/header/header'
import Sidebar from '../common/sidebar/main-sidebar'
import { Button } from 'antd'

import { LeftOutlined } from '@ant-design/icons'

const BaseLayout = () => {
    const navigate = useNavigate()
    const location = useLocation()

    // Check if URL has exactly two path segments
    const pathSegments = location.pathname.split('/').filter(Boolean)
    const showBackButton = pathSegments.length === 2 || pathSegments.length === 3
    return (
        <div>
            <Sidebar />
            <div className="ml-[226px]">
                <Header />
                <div className="mt-[70px] pl-5 pt-4 pr-2">
                    {showBackButton && (
                        <Button
                            onClick={() => navigate(-1)}
                            icon={<LeftOutlined />}
                            className="mb-4">
                            Back
                        </Button>
                    )}
                    <div>
                        <Outlet />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BaseLayout
