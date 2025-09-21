import { Menu } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getIcon } from '../../../utils/iconMapping';
import { navigationItems } from '../../../constants/navigation';

const Sidebar = ({ collapsed }) => {
  const location = useLocation();
  const [openKeys, setOpenKeys] = useState([]);

  // Create a flat map of all routes to keys for easier lookup
  const createRouteKeyMap = (items) => {
    const map = {};

    items.forEach((item) => {
      // Add top-level items
      if (item.to) {
        map[item.to] = item.key;
      }

      // Add child items
      if (item.children) {
        item.children.forEach((child) => {
          if (child.to) {
            map[child.to] = child.key;
          }
        });
      }
    });

    return map;
  };

  // Create parent map for opening correct submenus
  const createParentMap = (items) => {
    const map = {};

    items.forEach((item) => {
      if (item.children) {
        item.children.forEach((child) => {
          if (child.to) {
            map[child.to] = item.key;
          }
        });
      }
    });

    return map;
  };

  const routeKeyMap = createRouteKeyMap(navigationItems);
  const parentMap = createParentMap(navigationItems);

  // Find selected key based on current path
  const getSelectedKey = (currentPath) => {
    // Direct match
    if (routeKeyMap[currentPath]) {
      return routeKeyMap[currentPath];
    }

    // For paths that might have additional segments, find the best match
    const paths = Object.keys(routeKeyMap).sort((a, b) => b.length - a.length);

    for (const path of paths) {
      if (path !== '/' && currentPath.startsWith(path + '/')) {
        return routeKeyMap[path];
      }
    }

    // Default to dashboard for root
    if (currentPath === '/') {
      return 'dashboard';
    }

    return null;
  };

  // Find parent key that should be open
  const getParentKey = (currentPath) => {
    // Direct match from parent map
    if (parentMap[currentPath]) {
      return parentMap[currentPath];
    }

    // Find parent for nested paths
    const paths = Object.keys(parentMap).sort((a, b) => b.length - a.length);

    for (const path of paths) {
      if (path !== '/' && currentPath.startsWith(path + '/')) {
        return parentMap[path];
      }
    }

    return null;
  };

  // Update open keys when location changes
  useEffect(() => {
    const parentKey = getParentKey(location.pathname);
    if (parentKey) {
      setOpenKeys([parentKey]);
    } else {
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
  const selectedKey = getSelectedKey(location.pathname);

  // Debug logging
  console.log('=== SIDEBAR DEBUG ===');
  console.log('Current path:', location.pathname);
  console.log('Route key map:', routeKeyMap);
  console.log('Parent map:', parentMap);
  console.log('Selected key:', selectedKey);
  console.log('Parent key:', getParentKey(location.pathname));
  console.log('Open keys:', openKeys);
  console.log('=====================');

  return (
    <div
      style={{
        width: collapsed ? 80 : 260,
      }}
      className="h-full border-r border-gray-200 pt-[72px] pb-4  transition-all duration-300 bg-white shadow-sm"
    >
      <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 mt-2 pr-2">
        <Menu
          mode="inline"
          theme="light"
          inlineCollapsed={collapsed}
          items={menuItems}
          className="h-full border-r-0"
          style={{
            fontSize: '14px',
          }}
          selectedKeys={selectedKey ? [selectedKey] : []}
          openKeys={collapsed ? [] : openKeys}
          onOpenChange={(keys) => {
            console.log('Menu onOpenChange:', keys);
            setOpenKeys(keys);
          }}
        />
      </div>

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
          font-weight: 500;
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
          background-color: #e3f2fd !important;
          border-right: 3px solid #1976d2;
          position: relative;
        }

        .ant-menu-item-selected::after {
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

        .ant-menu-sub .ant-menu-item-selected {
          background-color: #e3f2fd !important;
          border-radius: 6px;
        }
      `}</style>
    </div>
  );
};

export default Sidebar;
