import { Menu } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

import { getIcon } from '../../../utils/iconMapping';
import { navigationItems } from '../../../constants/navigation';

const Sidebar = ({ collapsed }) => {
  const location = useLocation();
  const [openKeys, setOpenKeys] = useState([]);

  // Find which parent menu should be open based on the current path
  const findParentKey = (items, currentPath) => {
    for (let item of items) {
      if (item.children) {
        const childMatch = item.children.find((child) => {
          // Exact match for the path
          return currentPath === child.to || (child.to !== '/' && currentPath.startsWith(child.to + '/'));
        });
        if (childMatch) return item.key;
      }
    }
    return '';
  };

  // Find the active menu item key with exact matching logic
  const findSelectedKey = (items, currentPath) => {
    // First check for exact matches in top-level items
    for (let item of items) {
      if (item.to && currentPath === item.to) {
        return item.key;
      }
    }

    // Then check children for exact matches
    for (let item of items) {
      if (item.children) {
        for (let child of item.children) {
          // Exact match or starts with child path (but not root)
          if (currentPath === child.to || (child.to !== '/' && currentPath.startsWith(child.to + '/'))) {
            return child.key;
          }
        }
      }
    }

    // If no exact match found and we're on root, return dashboard
    if (currentPath === '/') {
      return 'dashboard';
    }

    return '';
  };

  useEffect(() => {
    const parentKey = findParentKey(navigationItems, location.pathname);
    if (parentKey) {
      setOpenKeys([parentKey]);
    } else {
      // If no parent found, close all submenus
      setOpenKeys([]);
    }
  }, [location.pathname]);

  const convertToMenuItems = (items) => {
    return items.map((item) => {
      if (item.children) {
        return {
          key: item.key,
          label: item.label,
          icon: getIcon(item.icon),
          children: item.children.map((child) => ({
            key: child.key,
            icon: getIcon(child.icon),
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
        icon: getIcon(item.icon),
      };
    });
  };

  const menuItems = convertToMenuItems(navigationItems);
  const selectedKey = findSelectedKey(navigationItems, location.pathname);

  console.log('menuItems',  selectedKey);

  return (
    <div
      style={{
        width: collapsed ? 80 : 260,
      }}
      className="h-full border-r border-gray-200 pt-[72px] transition-all duration-300 bg-white shadow-sm"
    >
      <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        <Menu
          mode="inline"
          theme="light"
          inlineCollapsed={collapsed}
          items={menuItems}
          className="h-full border-r-0"
          style={{
            fontSize: '14px',
          }}
          // ✅ Correctly highlight current route
          selectedKeys={selectedKey ? [selectedKey] : []}
          // ✅ Keep parent menu open
          openKeys={collapsed ? [] : openKeys}
          onOpenChange={(keys) => setOpenKeys(keys)}
        />
      </div>

      {/* ✅ Enhanced CSS with better visual hierarchy */}
      <style jsx>{`
        .menu-link {
          color: #374151;
          transition: color 0.2s ease;
          text-decoration: none;
        }

        .menu-link:hover {
          color: #1976d2;
          text-decoration: none;
        }

        .ant-menu-item-selected .menu-link {
          color: #1976d2 !important;
          font-weight: 400;
        }

        .ant-menu-submenu-selected > .ant-menu-submenu-title {
          color: #1976d2 !important;
          font-weight: 500;
        }

        .ant-menu-item:hover {
          background-color: #f8fafc !important;
        }

        .ant-menu-submenu-title:hover {
          background-color: #f8fafc !important;
        }

        .ant-menu-item-selected {
          background-color: #eff6ff !important;
          border-right: 3px solid #1976d2;
          position: relative;
        }

        .ant-menu-item-selected::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: #1976d2;
        }

        .ant-menu-submenu-open > .ant-menu-submenu-title {
          background-color: #f1f5f9 !important;
        }

        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }

        .scrollbar-thin::-webkit-scrollbar-track {
          background: #f1f5f9;
        }

        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 2px;
        }

        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }

        /* Better spacing and typography */
        .ant-menu-inline .ant-menu-item {
          margin: 0;
          margin-bottom: 2px;
          border-radius: 6px;
          margin-left: 8px;
          margin-right: 8px;
          height: 40px;
          line-height: 40px;
        }

        .ant-menu-inline .ant-menu-submenu-title {
          margin: 0;
          margin-bottom: 2px;
          border-radius: 6px;
          margin-left: 8px;
          margin-right: 8px;
          height: 40px;
          line-height: 40px;
        }

        .ant-menu-sub .ant-menu-item {
          margin-left: 12px;
          margin-right: 12px;
          height: 36px;
          line-height: 36px;
          padding-left: 32px !important;
        }
      `}</style>
    </div>
  );
};

export default Sidebar;
