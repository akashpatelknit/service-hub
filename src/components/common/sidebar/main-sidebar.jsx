import { Menu, Tooltip } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getIcon } from '../../../utils/iconMapping';
import { topNavigationItems, navigationGroups, systemNavigationItem, navigationItems } from '../../../constants/navigation';
import { useTheme } from '@/theme/ThemeProvider';

const Sidebar = ({ collapsed, onNavigate = () => {}, topOffset = true }) => {
  const location = useLocation();
  const [openKeys, setOpenKeys] = useState([]);
  const { isDark } = useTheme();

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

  // Wraps a nav item's label so collapsed (icon-only) mode still exposes the
  // full label via a hover tooltip — antd only does this automatically for
  // submenu flyouts, not for leaf items.
  const renderLabel = (label, to) => {
    const link = (
      <Link to={to} className="menu-link" onClick={onNavigate}>
        {label}
      </Link>
    );

    if (!collapsed) return link;

    return (
      <Tooltip title={label} placement="right">
        {link}
      </Tooltip>
    );
  };

  const convertToMenuItems = (items) => {
    return items.map((item) => {
      if (item.children) {
        return {
          key: item.key,
          // Collapsed parent sections already reveal their label contextually via
          // antd's hover flyout (which lists these children with their own labels),
          // so no extra tooltip here — that would just double up with the flyout.
          label: item.label,
          icon: getIcon(item.icon),
          children: item.children.map((child) => ({
            key: child.key,
            icon: getIcon(child.icon),
            label: renderLabel(child.label, child.to),
          })),
        };
      }
      return {
        key: item.key,
        label: renderLabel(item.label, item.to),
        icon: getIcon(item.icon),
      };
    });
  };

  const mainMenuItems = [
    ...convertToMenuItems(topNavigationItems),
    ...navigationGroups.map((group) => ({
      key: `group-${group.key}`,
      type: 'group',
      label: collapsed ? null : group.label,
      children: convertToMenuItems(group.items),
    })),
  ];

  const systemMenuItems = convertToMenuItems([systemNavigationItem]);

  const selectedKey = getSelectedKey(location.pathname);
  const selectedKeys = selectedKey ? [selectedKey] : [];

  return (
    <div
      style={{
        width: collapsed ? 80 : 260,
      }}
      className={`h-full flex flex-col border-r border-line dark:border-line-dark ${topOffset ? 'pt-[72px]' : 'pt-4'} pb-2 transition-all duration-300 bg-surface dark:bg-surface-dark`}
    >
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 mt-2 pr-2">
        <Menu
          mode="inline"
          theme={isDark ? 'dark' : 'light'}
          inlineCollapsed={collapsed}
          items={mainMenuItems}
          className="h-full border-r-0"
          style={{
            fontSize: '14px',
          }}
          selectedKeys={selectedKeys}
          openKeys={collapsed ? [] : openKeys}
          onOpenChange={(keys) => setOpenKeys(keys)}
        />
      </div>

      <div className="shrink-0 border-t border-line dark:border-line-dark pt-2 px-0">
        <Menu
          mode="inline"
          theme={isDark ? 'dark' : 'light'}
          inlineCollapsed={collapsed}
          items={systemMenuItems}
          className="border-r-0"
          style={{
            fontSize: '14px',
          }}
          selectedKeys={selectedKeys}
        />
      </div>

      <style jsx>{`
        /* ============================================================
           Group section labels ("CATALOG", "PEOPLE", ...)
           ============================================================ */
        .ant-menu-item-group-title {
          padding: 20px 20px 6px 20px !important;
          font-size: 12px;
          line-height: 1.3;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          color: #9ca3af;
        }

        .ant-menu-item-group:first-of-type .ant-menu-item-group-title {
          padding-top: 8px !important;
        }

        .dark .ant-menu-item-group-title {
          color: #7b8190;
        }

        /* ============================================================
           Base link/icon colors — inactive state (muted, standard weight)
           ============================================================ */
        .menu-link {
          color: #9ca3af;
          transition: color 0.2s ease;
          text-decoration: none;
        }

        .ant-menu-item .anticon,
        .ant-menu-submenu-title .anticon {
          color: #9ca3af;
          transition: color 0.2s ease;
        }

        .dark .menu-link,
        .dark .ant-menu-item .anticon,
        .dark .ant-menu-submenu-title .anticon {
          color: #7b8190;
        }

        /* ============================================================
           Hover (non-active) — subtle neutral tint, distinct from active green
           ============================================================ */
        .ant-menu-item:not(.ant-menu-item-selected):hover {
          background-color: #f9fafb !important;
        }

        .ant-menu-submenu:not(.ant-menu-submenu-selected) > .ant-menu-submenu-title:hover {
          background-color: #f9fafb !important;
        }

        .dark .ant-menu-item:not(.ant-menu-item-selected):hover {
          background-color: #232733 !important;
        }

        .dark .ant-menu-submenu:not(.ant-menu-submenu-selected) > .ant-menu-submenu-title:hover {
          background-color: #232733 !important;
        }

        /* ============================================================
           Active PARENT section (e.g. "Products" expanded/current) —
           tinted green fill, full green icon/text, medium weight.
           No border/outline — fill + color only.
           ============================================================ */
        .ant-menu-submenu-selected > .ant-menu-submenu-title,
        .ant-menu-submenu-open > .ant-menu-submenu-title {
          background-color: #f0fdf4 !important;
        }

        .ant-menu-submenu-selected > .ant-menu-submenu-title .ant-menu-title-content,
        .ant-menu-submenu-open > .ant-menu-submenu-title .ant-menu-title-content,
        .ant-menu-submenu-selected > .ant-menu-submenu-title .anticon,
        .ant-menu-submenu-open > .ant-menu-submenu-title .anticon {
          color: #16a34a !important;
          font-weight: 500;
        }

        .dark .ant-menu-submenu-selected > .ant-menu-submenu-title,
        .dark .ant-menu-submenu-open > .ant-menu-submenu-title {
          background-color: #12281b !important;
        }

        .dark .ant-menu-submenu-selected > .ant-menu-submenu-title .ant-menu-title-content,
        .dark .ant-menu-submenu-open > .ant-menu-submenu-title .ant-menu-title-content,
        .dark .ant-menu-submenu-selected > .ant-menu-submenu-title .anticon,
        .dark .ant-menu-submenu-open > .ant-menu-submenu-title .anticon {
          color: #22c55e !important;
        }

        /* ============================================================
           Active LEAF item (the actual current page) — tinted green fill
           PLUS a left-edge accent bar. Items sit on an 8/12px inset "pill"
           margin (see layout rules below), so the bar is a pseudo-element
           pulled outward with a negative offset to reach the sidebar's true
           inner edge, rather than a border/box-shadow on the item itself —
           that keeps every row's own box (and its hover/rest state) unchanged.
           ============================================================ */
        .ant-menu-item-selected {
          background-color: #f0fdf4 !important;
          position: relative;
        }

        .ant-menu-item-selected::before {
          content: '';
          position: absolute;
          top: 0;
          bottom: 0;
          left: -8px;
          width: 3px;
          border-radius: 0 2px 2px 0;
          background: #16a34a;
        }

        .ant-menu-sub .ant-menu-item-selected::before {
          left: -12px;
        }

        .ant-menu-item-selected .menu-link,
        .ant-menu-item-selected .anticon {
          color: #16a34a !important;
          font-weight: 500;
        }

        .dark .ant-menu-item-selected {
          background-color: #12281b !important;
        }

        .dark .ant-menu-item-selected::before {
          background: #22c55e;
        }

        .dark .ant-menu-item-selected .menu-link,
        .dark .ant-menu-item-selected .anticon {
          color: #22c55e !important;
        }

        /* ============================================================
           Kill every leftover antd focus/selection artifact (outline,
           default box-shadow, active-state ripple) so the styles above
           are the ONLY thing communicating active state — this is the
           root cause of the stray outline box around expanded sections.
           ============================================================ */
        .ant-menu-item,
        .ant-menu-submenu-title {
          outline: none !important;
        }

        .ant-menu-item:focus,
        .ant-menu-item:focus-visible,
        .ant-menu-submenu-title:focus,
        .ant-menu-submenu-title:focus-visible {
          outline: none !important;
          box-shadow: none !important;
        }

        .ant-menu-item::after {
          border-right: none !important;
        }

        /* ============================================================
           Chevron rotation — smooth, matches ThemeToggle's 200ms timing
           ============================================================ */
        .ant-menu-submenu-arrow {
          transition: transform 200ms ease !important;
        }

        /* ============================================================
           Layout — row sizing/spacing scale, and scrollbar cosmetics.
           ============================================================ */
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

        .ant-menu-inline .ant-menu-item,
        .ant-menu-inline .ant-menu-submenu-title {
          margin: 0 0 2px 0;
          border-radius: 6px;
          margin-left: 8px;
          margin-right: 8px;
          width: calc(100% - 16px);
          height: 40px;
          line-height: 40px;
        }

        .ant-menu-sub .ant-menu-item {
          margin-left: 12px;
          margin-right: 12px;
          width: calc(100% - 24px);
          height: 36px;
          line-height: 36px;
          padding-left: 32px !important;
        }
      `}</style>
    </div>
  );
};

export default Sidebar;
