import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from '../common/header/header';
import Sidebar from '../common/sidebar/main-sidebar';
import { Button } from 'antd';
import { LeftOutlined } from '@ant-design/icons';
import { useState } from 'react';

const BaseLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const pathSegments = location.pathname.split('/').filter(Boolean);
  const showBackButton = pathSegments.length === 2 || pathSegments.length === 3;

  return (
    <div className="flex h-screen overflow-hidden bg-page dark:bg-page-dark transition-theme">
      {/* Sidebar */}
      <div className={`transition-all duration-300 ease-in-out ${collapsed ? 'w-[80px]' : 'w-[256px]'}`}>
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Fixed Header */}
        <Header collapsed={collapsed} setCollapsed={setCollapsed} />

        {/* Scrollable Content Area */}
        <div className="flex-1 p-5 mt-[70px] overflow-auto bg-page dark:bg-page-dark transition-theme">
          {/* {showBackButton && (
            <Button onClick={() => navigate(-1)} icon={<LeftOutlined />} className="mb-4">
              Back
            </Button>
          )} */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default BaseLayout;
