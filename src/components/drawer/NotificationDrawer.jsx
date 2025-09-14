import { useState, useEffect } from 'react';
import { Drawer, Badge, Tooltip, Empty, Spin, Dropdown, Menu, Button } from 'antd';
import {
  BellOutlined,
  DeleteOutlined,
  CheckOutlined,
  EyeOutlined,
  MoreOutlined,
  UserOutlined,
  ShopOutlined,
  TeamOutlined,
  CrownOutlined,
  LinkOutlined,
  FilterOutlined,
  CloseOutlined,
} from '@ant-design/icons';
import moment from 'moment';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';
import { limit } from 'firebase/firestore';
import { useMutate } from '@/hooks/useMutate';

const NotificationDrawer = () => {
  const [visible, setVisible] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [filter, setFilter] = useState({
    limit: 10,
  });

  const { mutate } = useMutate('POST');

  const { data, isLoading } = useDataFetch(ENDPOINTS.NOTIFICATION.INDEX, {
    limit: filter.limit,
  });

  useEffect(() => {
    setNotifications(data?.notifications || []);
  }, [data]);

  console.log('filter', filter);

  // Get notification type icon and styling
  const getNotificationTypeInfo = (type) => {
    const configs = {
      user: {
        icon: <UserOutlined className="w-4 h-4" />,
        bgColor: 'bg-blue-100',
        iconColor: 'text-blue-600',
        tagColor: 'bg-blue-100 text-blue-800',
      },
      vendor: {
        icon: <ShopOutlined className="w-4 h-4" />,
        bgColor: 'bg-green-100',
        iconColor: 'text-green-600',
        tagColor: 'bg-green-100 text-green-800',
      },
      admin: {
        icon: <CrownOutlined className="w-4 h-4" />,
        bgColor: 'bg-yellow-100',
        iconColor: 'text-yellow-600',
        tagColor: 'bg-yellow-100 text-yellow-800',
      },
      all: {
        icon: <TeamOutlined className="w-4 h-4" />,
        bgColor: 'bg-purple-100',
        iconColor: 'text-purple-600',
        tagColor: 'bg-purple-100 text-purple-800',
      },
    };
    return configs[type] || configs.all;
  };

  // Fetch unread count
  const fetchUnreadCount = async () => {};

  // Mark notification as read
  const handleMarkAsRead = async (notificationId) => {};

  // Mark all as read
  const handleMarkAllAsRead = async () => {};

  // Delete notification
  const handleDeleteNotification = async (notificationId) => {};

  // Handle notification click
  const handleNotificationClick = async (notification) => {
    if (!notification.isRead) {
      await handleMarkAsRead(notification._id);
    }

    if (notification.link) {
      window.open(notification.link, '_blank');
    }
  };

  // Filter options
  const filterOptions = [
    { key: 'all', label: 'All Notifications', count: notifications.length },
    { key: 'user', label: 'User Notifications' },
    { key: 'vendor', label: 'Vendor Notifications' },
    { key: 'admin', label: 'Admin Notifications' },
  ];

  // Filter menu
  const filterMenu = (
    <Menu
      selectedKeys={[filter]}
      onClick={({ key }) => {
        setFilter(key);
      }}
      className="min-w-48"
    >
      {filterOptions.map((option) => (
        <Menu.Item key={option.key} className="flex items-center justify-between">
          <span>{option.label}</span>
        </Menu.Item>
      ))}
    </Menu>
  );

  // Notification actions menu
  const getActionMenu = (notification) => (
    <Menu className="min-w-40">
      {!notification.isRead && (
        <Menu.Item key="read" icon={<EyeOutlined />} onClick={() => handleMarkAsRead(notification._id)}>
          Mark as Read
        </Menu.Item>
      )}
      {notification.link && (
        <Menu.Item key="link" icon={<LinkOutlined />} onClick={() => window.open(notification.link, '_blank')}>
          Open Link
        </Menu.Item>
      )}
      <Menu.Item
        key="delete"
        icon={<DeleteOutlined />}
        onClick={() => handleDeleteNotification(notification._id)}
        className="text-red-600 hover:text-red-700"
      >
        Delete
      </Menu.Item>
    </Menu>
  );

  // Notification Item Component
  const NotificationItem = ({ notification }) => {
    const typeInfo = getNotificationTypeInfo(notification.type);

    return (
      <div
        onClick={() => handleNotificationClick(notification)}
        className={`
          p-4 border-b border-gray-100 cursor-pointer transition-all duration-200 hover:bg-gray-50 group
          ${!notification.isRead ? 'bg-green-50 border-l-4 border-l-green-500' : ''}
        `}
      >
        <div className="flex items-start space-x-3">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div
              className={`
              w-10 h-10 rounded-full flex items-center justify-center
              ${typeInfo.bgColor} ${typeInfo.iconColor}
            `}
            >
              {notification.image ? (
                <img src={notification.image} alt="" className="w-full h-full rounded-full object-cover" />
              ) : (
                typeInfo.icon
              )}
            </div>
            {!notification.isRead && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <h4
                className={`
                text-sm line-clamp-2 pr-2
                ${!notification.isRead ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'}
              `}
              >
                {notification.title}
              </h4>

              {/* Actions Menu */}
              <Dropdown overlay={getActionMenu(notification)} trigger={['click']} placement="bottomRight">
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-200 rounded"
                >
                  <MoreOutlined className="w-4 h-4 text-gray-400" />
                </button>
              </Dropdown>
            </div>

            {/* Description */}
            {notification.description && (
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">{notification.description}</p>
            )}

            {/* Meta Info */}
            <div className="flex items-center justify-between mt-2">
              <span
                className={`
                inline-flex items-center px-2 py-1 rounded-full text-xs font-medium
                ${typeInfo.tagColor}
              `}
              >
                {notification.type.toUpperCase()}
              </span>

              <span className="text-xs text-gray-400">{moment(notification.createdAt).fromNow()}</span>
            </div>

            {/* Link indicator */}
            {notification.link && (
              <div className="flex items-center mt-1">
                <LinkOutlined className="w-3 h-3 text-blue-500 mr-1" />
                <span className="text-xs text-blue-500">Has link</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  useEffect(() => {
    fetchUnreadCount();

    const interval = setInterval(() => {
      fetchUnreadCount();
      if (visible) {
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (visible) {
    }
  }, [visible]);

  return (
    <>
      {/* Notification Bell Button */}
      <Tooltip title="Notifications">
        <Badge count={notifications.length} size="small" overflowCount={99}>
          <Button
            type="text"
            size="large"
            className="flex items-center justify-center bg-gray-100 rounded-lg transition-colors hover:bg-gray-200"
            icon={<BellOutlined className="text-gray-600" style={{ fontSize: 18 }} />}
            onClick={() => setVisible(true)}
          />
        </Badge>
      </Tooltip>

      {/* Notification Drawer */}
      <Drawer
        title={null}
        placement="right"
        onClose={() => setVisible(false)}
        open={visible}
        width={420}
        className="notification-drawer"
        closeIcon={null}
      >
        {/* Custom Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white sticky top-0 z-10">
          <div className="flex items-center space-x-2">
            <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
            {unreadCount > 0 && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                {unreadCount} new
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            {/* Filter Dropdown */}
            <Dropdown overlay={filterMenu} trigger={['click']}>
              <Button
                size="small"
                type="text"
                icon={<FilterOutlined className="w-4 h-4" />}
                className="hover:bg-gray-100"
              >
                Filter
              </Button>
            </Dropdown>

            {/* Mark All Read */}
            {unreadCount > 0 && (
              <Button
                size="small"
                type="text"
                icon={<CheckOutlined className="w-4 h-4" />}
                onClick={handleMarkAllAsRead}
                className="hover:bg-gray-100"
              >
                Mark All Read
              </Button>
            )}

            {/* Close Button */}
            <Button
              type="text"
              size="small"
              icon={<CloseOutlined className="w-4 h-4" />}
              onClick={() => setVisible(false)}
              className="hover:bg-gray-100"
            />
          </div>
        </div>

        {/* Content */}
        <div className="h-full overflow-auto">
          <Spin spinning={loading && page === 1}>
            {notifications.length === 0 && !loading ? (
              <div className="flex flex-col items-center justify-center h-96">
                <Empty
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description={<span className="text-gray-500">No notifications found</span>}
                />
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {notifications.map((notification) => (
                  <NotificationItem key={notification._id} notification={notification} />
                ))}
              </div>
            )}

            {/* Load More Button */}
            {hasMore && notifications.length > 0 && (
              <div className="p-4 border-t border-gray-100">
                <Button
                  type="text"
                  loading={loading}
                  onClick={() =>
                    setFilter({
                      ...filter,
                      limit: limit * (page + 1),
                    })
                  }
                  className="w-full hover:bg-gray-50"
                >
                  Load More Notifications
                </Button>
              </div>
            )}
          </Spin>
        </div>
      </Drawer>
    </>
  );
};

export default NotificationDrawer;
