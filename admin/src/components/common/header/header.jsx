import { useState } from 'react';
import { Avatar, Button, Dropdown, Badge, Tooltip, Select } from 'antd';
import {
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SettingOutlined,
  UserOutlined,
  BellOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

import { useBreakpoint } from '@/hooks/useBreakpoint';
import QuickActionsPopover from '@/components/common/header/QuickActionsPopover';
import { useLogout, useAuthStore } from '@/features/auth';
import NotificationDrawer from '@/components/drawer/NotificationDrawer';
import AdminNotifications from '@/components/notification/AdminNotifications';
import ThemeToggle from '@/components/common/header/ThemeToggle';

// const NotificationDrawer = () => (
//   <Tooltip title="Notifications">
//     <Badge count={5} size="small">
//       <Button
//         type="text"
//         size="large"
//         className="flex items-center justify-center bg-gray-100 rounded-lg transition-colors"
//         icon={<BellOutlined className="text-gray-600" style={{ fontSize: 18 }} />}
//       />
//     </Badge>
//   </Tooltip>
// );

const Header = ({ collapsed, setCollapsed, onOpenMobileNav = () => {} }) => {
  const navigate = useNavigate();
  const { isDesktop } = useBreakpoint();
  const [loading, setLoading] = useState(false);
  const logoutMutation = useLogout();
  const { admin } = useAuthStore();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const userMenuItems = [
    // {
    //   key: 'profile',
    //   icon: <UserOutlined />,
    //   label: 'Profile',
    //   onClick: () => navigate('/profile'),
    // },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
      onClick: () => navigate('/settings'),
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
      danger: true,
    },
  ];

  return (
    <header className="h-[72px] w-full flex items-center px-6 border-b border-line dark:border-line-dark fixed right-0 top-0 bg-surface/95 dark:bg-surface-dark/95 backdrop-blur-sm z-50 shadow-sm transition-theme">
      <div className="flex items-center justify-between w-full">
        {/* Left Section */}
        <div className="flex items-center gap-6 flex-1">
          {/* Menu Toggle & Logo */}
          <div className="flex items-center gap-4">
            <Tooltip title={!isDesktop ? 'Open menu' : collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
              <Button
                type="text"
                size="large"
                onClick={() => (isDesktop ? setCollapsed(!collapsed) : onOpenMobileNav())}
                className="flex h-11 w-11 items-center justify-center hover:bg-surface-sunken dark:hover:bg-surface-dark-sunken rounded-btn transition-all duration-200 hover:scale-105"
              >
                {isDesktop && collapsed ? (
                  <MenuUnfoldOutlined className="text-ink-secondary dark:text-ink-secondary-dark" />
                ) : isDesktop ? (
                  <MenuFoldOutlined className="text-ink-secondary dark:text-ink-secondary-dark" />
                ) : (
                  <MenuUnfoldOutlined className="text-ink-secondary dark:text-ink-secondary-dark" />
                )}
              </Button>
            </Tooltip>

            <div className="flex items-center gap-3">
              <img
                src={collapsed ? '/servicehub-icon.svg' : '/servicehub-logo.svg'}
                alt="ServiceHub"
                className={collapsed ? 'h-9 w-auto' : 'h-12 w-auto'}
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* <Select
            placeholder="Location"
            options={[
              { label: 'All India', value: 'all' },
              { label: 'Andhra Pradesh', value: 'andhra_pradesh' },
              { label: 'Arunachal Pradesh', value: 'arunachal_pradesh' },
              { label: 'Assam', value: 'assam' },
              { label: 'Bihar', value: 'bihar' },
              { label: 'Chhattisgarh', value: 'chhattisgarh' },
              { label: 'Goa', value: 'goa' },
              { label: 'Gujarat', value: 'gujarat' },
              { label: 'Haryana', value: 'haryana' },
              { label: 'Himachal Pradesh', value: 'himachal_pradesh' },
              { label: 'Jharkhand', value: 'jharkhand' },
              { label: 'Karnataka', value: 'karnataka' },
              { label: 'Kerala', value: 'kerala' },
              { label: 'Madhya Pradesh', value: 'madhya_pradesh' },
              { label: 'Maharashtra', value: 'maharashtra' },
              { label: 'Manipur', value: 'manipur' },
              { label: 'Meghalaya', value: 'meghalaya' },
              { label: 'Mizoram', value: 'mizoram' },
              { label: 'Nagaland', value: 'nagaland' },
              { label: 'Odisha', value: 'odisha' },
              { label: 'Punjab', value: 'punjab' },
              { label: 'Rajasthan', value: 'rajasthan' },
              { label: 'Sikkim', value: 'sikkim' },
              { label: 'Tamil Nadu', value: 'tamil_nadu' },
              { label: 'Telangana', value: 'telangana' },
              { label: 'Tripura', value: 'tripura' },
              { label: 'Uttar Pradesh', value: 'uttar_pradesh' },
              { label: 'Uttarakhand', value: 'uttarakhand' },
              { label: 'West Bengal', value: 'west_bengal' },

              // 8 Union Territories
              { label: 'Andaman and Nicobar Islands', value: 'andaman_nicobar_islands' },
              { label: 'Chandigarh', value: 'chandigarh' },
              { label: 'Dadra and Nagar Haveli and Daman & Diu', value: 'dadra_nagar_haveli_daman_diu' },
              { label: 'Delhi (National Capital Territory)', value: 'delhi' },
              { label: 'Jammu & Kashmir', value: 'jammu_kashmir' },
              { label: 'Ladakh', value: 'ladakh' },
              { label: 'Lakshadweep', value: 'lakshadweep' },
              { label: 'Puducherry', value: 'puducherry' },
            ]}
            className="w-[200px]"
            allowClear
            showSearch
          /> */}

          <Dropdown
            menu={{ items: userMenuItems }}
            placement="bottomRight"
            trigger={['click']}
            arrow={{ pointAtCenter: true }}
          >
            <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-surface-sunken dark:hover:bg-surface-dark-sunken cursor-pointer transition-all duration-200 hover:shadow-sm">
              <div className="hidden lg:flex flex-col items-end">
                <span className="font-semibold text-ink-primary dark:text-ink-primary-dark text-sm">{admin?.fullName}</span>
                <span className="text-xs text-ink-secondary dark:text-ink-secondary-dark">Administrator</span>
              </div>
              <Avatar
                size={40}
                className="border-2 border-line dark:border-line-dark hover:border-primary dark:hover:border-primary-dark transition-colors"
                style={{ backgroundColor: '#16A34A' }}
              >
                <UserOutlined />
              </Avatar>
            </div>
          </Dropdown>
          {/* <QuickActionsPopover /> */}
          {/* <NotificationDrawer /> */}
          <AdminNotifications />
          <ThemeToggle />
          <Tooltip title="Settings">
            <Button
              type="text"
              size="large"
              onClick={() => navigate('/settings')}
              loading={loading}
              className="hidden lg:flex h-11 w-11 items-center justify-center bg-surface-sunken dark:bg-surface-dark-sunken rounded-btn transition-theme"
              icon={<SettingOutlined className="text-ink-secondary dark:text-ink-secondary-dark" style={{ fontSize: 18 }} />}
            />
          </Tooltip>
        </div>
      </div>
    </header>
  );
};

export default Header;
