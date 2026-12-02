import React from 'react';
import { Popover, Button, Grid, Card } from 'antd';
import { useNavigate } from 'react-router-dom';
import {
  PlusCircleOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  ShopOutlined,
  SafetyOutlined,
  BellOutlined,
  TagsOutlined,
  BarChartOutlined,
  WalletOutlined,
} from '@ant-design/icons';

import { Grip } from 'lucide-react';

const { useBreakpoint } = Grid;

const QuickActionsPopover = () => {
  const navigate = useNavigate();
  const screens = useBreakpoint();

  const quickActions = [
    {
      key: 'add-service',
      label: 'Add Service',
      icon: <PlusCircleOutlined className="text-blue-600" />,
      path: '/service-template/add',
      description: 'Create new service',
      color: 'bg-blue-50 hover:bg-blue-100',
    },
    {
      key: 'all-bookings',
      label: 'All Bookings',
      icon: <ShoppingCartOutlined className="text-green-600" />,
      path: '/bookings',
      description: 'Manage bookings',
      color: 'bg-green-50 hover:bg-green-100',
    },
    {
      key: 'all-users',
      label: 'Users',
      icon: <UserOutlined className="text-purple-600" />,
      path: '/users',
      description: 'User management',
      color: 'bg-purple-50 hover:bg-purple-100',
    },
    {
      key: 'all-vendors',
      label: 'Vendors',
      icon: <ShopOutlined className="text-orange-600" />,
      path: '/vendors',
      description: 'Vendor management',
      color: 'bg-orange-50 hover:bg-orange-100',
    },
    {
      key: 'kyc-requests',
      label: 'KYC Requests',
      icon: <SafetyOutlined className="text-red-600" />,
      path: '/kyc',
      description: 'Review KYC',
      color: 'bg-red-50 hover:bg-red-100',
    },
    {
      key: 'send-notification',
      label: 'Send Alert',
      icon: <BellOutlined className="text-yellow-600" />,
      path: '/notifications/send',
      description: 'Send notification',
      color: 'bg-yellow-50 hover:bg-yellow-100',
    },
    {
      key: 'create-coupon',
      label: 'Create Coupon',
      icon: <TagsOutlined className="text-pink-600" />,
      path: '/coupons/create',
      description: 'New promotion',
      color: 'bg-pink-50 hover:bg-pink-100',
    },
    {
      key: 'analytics',
      label: 'Analytics',
      icon: <BarChartOutlined className="text-indigo-600" />,
      path: '/analytics/overview',
      description: 'View reports',
      color: 'bg-indigo-50 hover:bg-indigo-100',
    },
    {
      key: 'transactions',
      label: 'Transactions',
      icon: <WalletOutlined className="text-teal-600" />,
      path: '/transactions',
      description: 'Financial data',
      color: 'bg-teal-50 hover:bg-teal-100',
    },
  ];

  const handleActionClick = (path) => {
    navigate(path);
  };

  const QuickActionsContent = (
    <div className="w-96 p-2">
      <div className="grid grid-cols-3 gap-2">
        {quickActions.map((action) => (
          <Card
            key={action.key}
            className={`${action.color} border-0 shadow-none cursor-pointer transition-all duration-200 hover:shadow-sm`}
            bodyStyle={{ padding: '12px 8px' }}
            onClick={() => handleActionClick(action.path)}
          >
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="text-xl">{action.icon}</div>
              <div>
                <div className="text-xs font-medium text-gray-800 leading-tight">{action.label}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <Popover
      content={QuickActionsContent}
      title={null}
      trigger="click"
      placement="bottomRight"
      overlayClassName="quick-actions-popover"
      getPopupContainer={(trigger) => trigger.parentElement || document.body}
    >
      <Button
        className="flex items-center justify-center bg-gray-100 rounded-lg transition-colors border-0 hover:bg-gray-200"
        icon={<Grip className="text-gray-600" style={{ fontSize: 18 }} />}
        size="large"
      />
    </Popover>
  );
};

export default QuickActionsPopover;
