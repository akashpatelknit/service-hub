import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from '../common/header/header';
import Sidebar from '../common/sidebar/main-sidebar';
import SidebarDrawer from '../common/sidebar/SidebarDrawer';
import { Button } from 'antd';
import { LeftOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import { useBreakpoint } from '@/hooks/useBreakpoint';

const BaseLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDesktop } = useBreakpoint();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Below desktop (mobile + tablet), the sidebar is a hamburger-triggered drawer —
  // no persistent rail. Only desktop keeps the push/shrink icon-collapse behavior.
  useEffect(() => {
    if (isDesktop) setMobileNavOpen(false);
  }, [isDesktop]);

  const pathSegments = location.pathname.split('/').filter(Boolean);
  const showBackButton = pathSegments.length === 2 || pathSegments.length === 3;

  const railWidth = collapsed ? 80 : 260;

  return (
    <div className="flex h-screen overflow-hidden bg-page dark:bg-page-dark transition-theme">
      {/* Sidebar */}
      {isDesktop ? (
        <div style={{ width: railWidth }} className="shrink-0 transition-all duration-300 ease-in-out">
          <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
        </div>
      ) : (
        <SidebarDrawer open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      )}

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Fixed Header */}
        <Header collapsed={collapsed} setCollapsed={setCollapsed} onOpenMobileNav={() => setMobileNavOpen(true)} />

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
