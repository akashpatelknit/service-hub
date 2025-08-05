import { Link, useMatch, useResolvedPath } from 'react-router-dom';
import AlertIcon from '../../../assets/sidebar/Alert';
import React, { useState } from 'react';
import { Button, Menu } from 'antd';
import {
  AppstoreOutlined,
  BellOutlined,
  ContainerOutlined,
  DashboardOutlined,
  DesktopOutlined,
  MailOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PieChartOutlined,
  ProductOutlined,
  ShopOutlined,
  UnorderedListOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { VscServerProcess } from 'react-icons/vsc';
import { CiViewList } from 'react-icons/ci';
import { MdMiscellaneousServices } from 'react-icons/md';
import { MdOutlinePayment } from 'react-icons/md';
import { FaUsers } from 'react-icons/fa';
import { IoAnalyticsOutline } from 'react-icons/io5';
import { CirclePlus } from 'lucide-react';

const Sidebar = ({ collapsed, setCollapsed }) => {
  const navItems = [
    {
      key: '1',
      to: '/',
      label: 'Dashboard',
      icon: <DashboardOutlined style={{ fontSize: 16 }} />,
    },
    {
      key: '2',
      label: 'Vendor Management',
      icon: <ShopOutlined style={{ fontSize: 16 }} />,
      children: [
        {
          key: '3',
          to: '/kyc',
          label: 'KYC Requests',
          icon: <VscServerProcess style={{ fontSize: 16 }} />,
        },
        {
          key: '4',
          to: '/vendors',
          label: 'All Vendors',
          icon: <UnorderedListOutlined style={{ fontSize: 16 }} />,
        },
        // {
        //   key: '20',
        //   to: '/kyc/add',
        //   label: 'Add KYC',
        //   icon: <CirclePlus size={16} />,
        // },
      ],
    },
    {
      key: '5',
      label: 'Booking Management',
      icon: <ProductOutlined style={{ fontSize: 16 }} />,
      children: [
        {
          key: '6',
          to: '/orders',
          icon: <ShopOutlined style={{ fontSize: 16 }} />,
          label: 'Order Management',
        },
        {
          key: '7',
          to: '/servicebookings',
          label: 'Service Bookings',
          icon: <MdMiscellaneousServices style={{ fontSize: 16 }} />,
        },
      ],
    },
    {
      key: '18',
      to: '/transactions',
      label: 'Transactions',
      icon: <IoAnalyticsOutline style={{ fontSize: 16 }} />,
    },
    {
      key: '13',
      to: '/products',
      label: 'Products',
      icon: <ProductOutlined style={{ fontSize: 16 }} />,
    },
    // {
    //     key: '9',
    //     to: '/',
    //     label: 'Payment Gateway',
    //     icon: <MdOutlinePayment style={{ fontSize: 16 }} />
    // },
    {
      key: '10',
      to: '/users',
      label: 'User Management',
      icon: <FaUsers style={{ fontSize: 16 }} />,
    },
    {
      key: '15',
      label: 'Service Management',
      icon: <ProductOutlined style={{ fontSize: 16 }} />,
      children: [
        {
          key: '16',
          to: '/services/available',
          icon: <ShopOutlined style={{ fontSize: 16 }} />,
          label: 'Available Services',
        },
        {
          key: '140',
          to: '/services/requested',
          icon: <ShopOutlined style={{ fontSize: 16 }} />,
          label: 'Requested Services',
        },
        {
          key: '17',
          to: '/services',
          label: 'Verified Services',
          icon: <MdMiscellaneousServices style={{ fontSize: 16 }} />,
        },
      ],
    },
    {
      key: '18',
      label: 'Promotions',
      icon: <ProductOutlined style={{ fontSize: 16 }} />,
      children: [
        {
          key: '19',
          to: '/coupons',
          icon: <ShopOutlined style={{ fontSize: 16 }} />,
          label: 'Coupons',
        },
        // {
        //     key: '20',
        //     to: '/',
        //     label: 'Referral Programs',
        //     icon: <MdMiscellaneousServices style={{ fontSize: 16 }} />
        // }
      ],
    },
    // {
    //     key: '11',
    //     to: '/',
    //     label: 'Reporting & Analysis',
    //     icon: <IoAnalyticsOutline style={{ fontSize: 16 }} />
    // },
    // {
    //     key: '12',
    //     to: '/',
    //     label: 'Profile',
    //     icon: <UserOutlined style={{ fontSize: 16 }} />
    // },
    {
      key: '14',
      to: '/categories',
      label: 'Category',
      icon: <IoAnalyticsOutline style={{ fontSize: 16 }} />,
    },
    {
      key: '8',
      to: '/notification',
      label: 'Notifications',
      icon: <BellOutlined style={{ fontSize: 16 }} />,
    },
  ];

  // Convert navItems to Ant Design Menu format
  const menuItems = navItems.map((item) => {
    if (item.children) {
      return {
        key: item.key,
        label: item.label,
        icon: item.icon,
        children: item.children.map((child) => ({
          key: child.key,
          icon: child.icon,
          label: (
            <Link to={child.to} className="menu-link">
              {child.label}
            </Link>
          ),
        })),
      };
    }

    return {
      key: item.key,
      label: (
        <Link to={item.to} className="menu-link">
          {item.label}
        </Link>
      ),
      icon: item.icon,
    };
  });

  return (
    <div
      style={{
        width: collapsed ? 80 : 226,
      }}
      className="h-full  border-r pt-[86px] transition-all duration-300"
    >
      <Menu
        defaultSelectedKeys={['1']}
        defaultOpenKeys={['sub1']}
        mode="inline"
        theme="light"
        inlineCollapsed={collapsed}
        items={menuItems}
        className="h-full"
      />
    </div>
  );
};

export default Sidebar;
