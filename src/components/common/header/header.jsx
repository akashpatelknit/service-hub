import React, { useEffect, useState } from 'react';
import { AutoComplete, Avatar, Button, Flex, Input, message, Dropdown, Badge, Tooltip, Select } from 'antd';
import {
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SettingOutlined,
  UserOutlined,
  BellOutlined,
  SearchOutlined,
} from '@ant-design/icons';

// Mock NotificationDrawer component for demo
const NotificationDrawer = () => (
  <Tooltip title="Notifications">
    <Badge count={5} size="small">
      <Button
        type="text"
        size="large"
        className="flex items-center justify-center bg-gray-100 rounded-lg transition-colors"
        icon={<BellOutlined className="text-gray-600" style={{ fontSize: 18 }} />}
      />
    </Badge>
  </Tooltip>
);

const Header = ({ collapsed, setCollapsed }) => {
  const navigate = (path) => {
    console.log(`Navigating to: ${path}`);
  };
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [data, setData] = useState([]);
  const [searchFocused, setSearchFocused] = useState(false);

  // Mock data for demo
  const mockVendors = [
    {
      _id: '1',
      firstName: 'John',
      lastName: 'Doe',
      phoneNumber: '+1234567890',
      selfieImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    },
    {
      _id: '2',
      firstName: 'Jane',
      lastName: 'Smith',
      phoneNumber: '+1234567891',
      selfieImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
    },
  ];

  useEffect(() => {
    if (search.length > 3) {
      setTimeout(() => {
        handleGetVendor();
      }, 1000);
    } else {
      setData([]);
    }
  }, [search]);

  const handleGetVendor = async () => {
    // Mock API call - replace with actual implementation
    try {
      // Simulate API delay
      setTimeout(() => {
        setData(
          mockVendors.filter(
            (vendor) =>
              vendor.firstName.toLowerCase().includes(search.toLowerCase()) ||
              vendor.lastName.toLowerCase().includes(search.toLowerCase())
          )
        );
      }, 300);
    } catch (err) {
      console.log(err);
    }
  };

  const handleLogout = () => {
    setLoading(true);
    // Mock logout - replace with actual implementation
    setTimeout(() => {
      localStorage.removeItem('accessToken');
      navigate('/login');
      message.success('Logout Successfully');
      setLoading(false);
    }, 1000);
  };

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
      onClick: () => navigate('/profile'),
    },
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
    <header className="h-[72px] w-full flex items-center px-6 border-b border-gray-200 fixed right-0 top-0 bg-white/95 backdrop-blur-sm z-50 shadow-sm">
      <div className="flex items-center justify-between w-full">
        {/* Left Section */}
        <div className="flex items-center gap-6 flex-1">
          {/* Menu Toggle & Logo */}
          <div className="flex items-center gap-4">
            <Tooltip title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
              <Button
                type="text"
                size="large"
                onClick={() => setCollapsed(!collapsed)}
                className="flex items-center justify-center hover:bg-gray-100 rounded-lg transition-all duration-200 hover:scale-105"
              >
                {collapsed ? (
                  <MenuUnfoldOutlined className="text-gray-700" />
                ) : (
                  <MenuFoldOutlined className="text-gray-700" />
                )}
              </Button>
            </Tooltip>

            <div className="flex items-center gap-3">
              <img
                src="/logo.svg"
                alt="Logo"
                className="h-8 w-auto"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md">
            <AutoComplete
              popupClassName="shadow-lg border-0 rounded-xl"
              popupMatchSelectWidth={false}
              style={{ width: '100%' }}
              onSelect={(value) => console.log(value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              options={data?.map((item) => ({
                value: item.firstName,
                label: (
                  <div
                    className="p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                    onClick={() => navigate(`/vendor/${item._id}`)}
                  >
                    <Flex gap={12} align="center">
                      <Avatar src={item?.selfieImage} size={40} className="border-2 border-gray-200" />
                      <Flex vertical gap={2}>
                        <span className="font-medium text-gray-800">
                          {item.firstName} {item.lastName}
                        </span>
                        <span className="text-sm text-gray-500">{item.phoneNumber}</span>
                      </Flex>
                    </Flex>
                  </div>
                ),
              }))}
            >
              <Input
                size="large"
                placeholder="Search vendors..."
                prefix={<SearchOutlined className="text-gray-400" />}
                onChange={(e) => setSearch(e.target.value)}
                className={`rounded-xl border-gray-200 transition-all duration-200 ${
                  searchFocused ? 'shadow-md border-blue-300' : 'hover:border-gray-300'
                }`}
                style={{
                  backgroundColor: '#fafafa',
                }}
              />
            </AutoComplete>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <Select
            placeholder="Location"
            options={[
              { label: 'All India', value: 'all' },

              // 28 States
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
          />

          {/* Notifications */}

          {/* User Profile Dropdown */}
          <Dropdown
            menu={{ items: userMenuItems }}
            placement="bottomRight"
            trigger={['click']}
            arrow={{ pointAtCenter: true }}
          >
            <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-50 cursor-pointer transition-all duration-200 hover:shadow-sm">
              <div className="hidden md:flex flex-col items-end">
                <span className="font-semibold text-gray-800 text-sm">MineSafe360</span>
                <span className="text-xs text-gray-500">Administrator</span>
              </div>
              <Avatar
                size={40}
                className="border-2 border-gray-200 hover:border-blue-300 transition-colors"
                style={{ backgroundColor: '#1976D2' }}
              >
                <UserOutlined />
              </Avatar>
            </div>
          </Dropdown>
          <NotificationDrawer />
          {/* Quick Settings */}
          <Tooltip title="Settings">
            <Button
              type="text"
              size="large"
              onClick={() => navigate('/settings')}
              loading={loading}
              className="flex items-center justify-center bg-gray-100 rounded-lg transition-colors"
              icon={<SettingOutlined className="text-gray-600" style={{ fontSize: 18 }} />}
            />
          </Tooltip>
        </div>
      </div>
    </header>
  );
};

export default Header;
