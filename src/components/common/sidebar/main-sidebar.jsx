import { Menu } from 'antd';
import { Link } from 'react-router-dom';

import { getIcon } from '../../../utils/iconMapping';
import { navigationItems } from '../../../constants/navigation';

const Sidebar = ({ collapsed }) => {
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

  return (
    <div
      style={{
        width: collapsed ? 80 : 260,
      }}
      className="h-full border-r border-gray-200 pt-[72px] transition-all duration-300 bg-white shadow-sm"
    >
      <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        <Menu
          defaultSelectedKeys={['dashboard']}
          mode="inline"
          theme="light"
          inlineCollapsed={collapsed}
          items={menuItems}
          className="h-full border-r-0"
          style={{
            fontSize: '14px',
          }}
          onChange={(value) => console.log(value)}
        />
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .menu-link {
          font-weight: 500;
          color: #374151;
          transition: color 0.2s ease;
        }

        .menu-link:hover {
          color: #1976d2;
        }

        .ant-menu-item-selected .menu-link {
          color: #1976d2 !important;
        }

        .ant-menu-submenu-selected > .ant-menu-submenu-title {
          color: #1976d2 !important;
        }

        .ant-menu-item:hover {
          background-color: #f3f4f6 !important;
        }

        .ant-menu-submenu-title:hover {
          background-color: #f3f4f6 !important;
        }

        .ant-menu-item-selected {
          background-color: #eff6ff !important;
          border-right: 3px solid #1976d2;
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
      `}</style>
    </div>
  );
};

export default Sidebar;
