import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from '../common/header/header';
import Sidebar from '../common/sidebar/main-sidebar';
import { Button } from 'antd';
import { LeftOutlined } from '@ant-design/icons';

const BaseLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const pathSegments = location.pathname.split('/').filter(Boolean);
  const showBackButton = pathSegments.length === 2 || pathSegments.length === 3;

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 ml-[226px]">
        {/* Fixed Header */}
        <Header />

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto p-5 mt-[70px]">
          {showBackButton && (
            <Button onClick={() => navigate(-1)} icon={<LeftOutlined />} className="mb-4">
              Back
            </Button>
          )}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default BaseLayout;
