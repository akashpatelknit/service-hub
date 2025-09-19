import { useState, useEffect } from 'react';
import { Drawer, Badge, Tooltip, Empty, Spin, Button, Input, Dropdown, Menu } from 'antd';
import {
  BellOutlined,
  SearchOutlined,
  MoreOutlined,
  UserOutlined,
  ShopOutlined,
  TeamOutlined,
  CrownOutlined,
  ReadFilled,
  DeleteFilled,
  SendOutlined,
} from '@ant-design/icons';
import moment from 'moment';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';
import { useMutate } from '@/hooks/useMutate';

const NotificationDrawer = () => {
  const [visible, setVisible] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const { mutate } = useMutate('DELETE');
  const { mutate: patch } = useMutate('PATCH');

  const { data, isLoading } = useDataFetch(ENDPOINTS.NOTIFICATION.INDEX, {
    limit: 20,
    page,
    type: selectedFilter === 'all' ? undefined : selectedFilter,
    search: searchQuery || undefined,
  });

  useEffect(() => {
    if (data?.notifications) {
      setNotifications(data.notifications.filter((n) => !n.isDelete));
      setHasMore(data.hasMore || false);
    }
  }, [data]);

  const getNotificationTypeInfo = (type, isRead = false) => {
    const configs = {
      user: {
        icon: <UserOutlined className="w-4 h-4" />,
        emoji: '👤',
        bgColor: isRead ? 'bg-gray-50' : 'bg-blue-50',
        leftBorder: 'border-l-4 border-blue-500',
        dotColor: 'bg-blue-500',
        tagColor: 'bg-blue-100 text-blue-700',
        label: 'User',
      },
      vendor: {
        icon: <ShopOutlined className="w-4 h-4" />,
        emoji: '🏪',
        bgColor: isRead ? 'bg-gray-50' : 'bg-green-50',
        leftBorder: 'border-l-4 border-green-500',
        dotColor: 'bg-green-500',
        tagColor: 'bg-green-100 text-green-700',
        label: 'Vendor',
      },
      admin: {
        icon: <CrownOutlined className="w-4 h-4" />,
        emoji: '👑',
        bgColor: isRead ? 'bg-gray-50' : 'bg-yellow-50',
        leftBorder: 'border-l-4 border-yellow-500',
        dotColor: 'bg-yellow-500',
        tagColor: 'bg-yellow-100 text-yellow-700',
        label: 'Admin',
      },
      all: {
        icon: <TeamOutlined className="w-4 h-4" />,
        emoji: '📢',
        bgColor: isRead ? 'bg-gray-50' : 'bg-purple-50',
        leftBorder: 'border-l-4 border-purple-500',
        dotColor: 'bg-purple-500',
        tagColor: 'bg-purple-100 text-purple-700',
        label: 'All',
      },
    };
    return configs[type] || configs.all;
  };

  const getFilterOptions = () => {
    const allNotifications = notifications.filter((n) => !n.isDelete);
    return [
      {
        key: 'all',
        label: 'All',
        count: allNotifications.length,
        color: 'bg-gray-100 text-gray-700',
      },
      {
        key: 'user',
        label: 'User',
        count: allNotifications.filter((n) => n.type === 'user').length,
        color: 'bg-blue-100 text-blue-700',
      },
      {
        key: 'vendor',
        label: 'Vendor',
        count: allNotifications.filter((n) => n.type === 'vendor').length,
        color: 'bg-green-100 text-green-700',
      },
      {
        key: 'admin',
        label: 'Admin',
        count: allNotifications.filter((n) => n.type === 'admin').length,
        color: 'bg-yellow-100 text-yellow-700',
      },
    ];
  };

  // Mark notification as read
  const handleMarkAsRead = async (notificationId) => {
    try {
      await patch({
        endpoint: ENDPOINTS.NOTIFICATION.MARK_AS_READ(notificationId),
      });
      setNotifications((prev) => prev.map((n) => (n._id === notificationId ? { ...n, isRead: true } : n)));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  // Mark all notifications as read
  const handleMarkAllAsRead = async () => {
    try {
      setLoading(true);
      await mutate(ENDPOINTS.NOTIFICATION.MARK_ALL_READ);
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    } finally {
      setLoading(false);
    }
  };

  // Delete notification
  const handleDeleteNotification = async (notificationId) => {
    try {
      await mutate({
        endpoint: ENDPOINTS.NOTIFICATION.DELETE(notificationId),
      });
      setNotifications((prev) => prev.filter((n) => n._id !== notificationId));
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  };

  // Handle notification click
  const handleNotificationClick = async (notification) => {
    if (!notification.isRead) {
      await handleMarkAsRead(notification._id);
    }

    if (notification.link) {
      window.open(notification.link, '_blank');
    }
  };

  // Filter notifications based on search and selected filter
  const filteredNotifications = notifications.filter((notification) => {
    if (notification.isDelete) return false;

    const matchesSearch =
      searchQuery === '' ||
      notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (notification.description && notification.description.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesFilter = selectedFilter === 'all' || notification.type === selectedFilter;

    return matchesSearch && matchesFilter;
  });

  // Group notifications by date
  const groupNotificationsByDate = (notifications) => {
    const today = moment().startOf('day');
    const yesterday = moment().subtract(1, 'day').startOf('day');

    return notifications.reduce((acc, notification) => {
      const notificationDate = moment(notification.createdAt).startOf('day');

      let category;
      if (notificationDate.isSame(today)) {
        category = 'Today';
      } else if (notificationDate.isSame(yesterday)) {
        category = 'Yesterday';
      } else {
        category = notificationDate.format('MMMM DD, YYYY');
      }

      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(notification);
      return acc;
    }, {});
  };

  const groupedNotifications = groupNotificationsByDate(filteredNotifications);

  // Get unread count
  const unreadCount = notifications.filter((n) => !n.isRead && !n.isDelete).length;

  const NotificationItem = ({ notification }) => {
    const typeInfo = getNotificationTypeInfo(notification.type, notification.isRead);

    return (
      <div
        className={`
          relative p-3 mb-2 rounded-lg cursor-pointer transition-all hover:shadow-sm
          ${typeInfo.leftBorder} ${typeInfo.bgColor}
        `}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            {/* Content */}
            <div className="flex-1 min-w-0">
              <h4
                className={`text-sm leading-5 ${!notification.isRead ? 'font-semibold text-gray-900' : 'font-medium text-gray-600'}`}
              >
                {notification.title}
              </h4>

              {notification.description && (
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{notification.description}</p>
              )}

              <div className="flex items-center justify-between mt-2">
                <span
                  className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${typeInfo.tagColor}`}
                >
                  {typeInfo.label}
                </span>
                <span className="text-xs text-gray-500">{moment(notification.createdAt).fromNow()}</span>
              </div>
            </div>

            {/* Unread indicator */}
            {!notification.isRead && (
              <div className={`w-2 h-2 rounded-full ${typeInfo.dotColor} flex-shrink-0 mt-2 mr-5`}></div>
            )}
          </div>

          <Dropdown
            overlay={
              <Menu>
                <Menu.Item key="duplicate" icon={<ReadFilled />} onClick={() => handleMarkAsRead(notification?._id)}>
                  Mark as read
                </Menu.Item>
                <Menu.Item
                  key="archive"
                  icon={<DeleteFilled />}
                  onClick={() => handleDeleteNotification(notification?._id)}
                >
                  Delete
                </Menu.Item>
                <Menu.Item key="publish" icon={<SendOutlined />}>
                  Go to details
                </Menu.Item>
              </Menu>
            }
            trigger={['click']}
            placement="bottomRight"
          >
            <Button size="small" type="text" icon={<MoreOutlined />} className="ml-2" />
          </Dropdown>
        </div>
      </div>
    );
  };

  // Search handler with debounce
  useEffect(() => {
    const delayedSearch = setTimeout(() => {
      setPage(1); // Reset to first page when searching
    }, 500);

    return () => clearTimeout(delayedSearch);
  }, [searchQuery]);

  return (
    <>
      {/* Notification Bell Button */}
      <Tooltip title="Notifications">
        <Badge count={unreadCount} size="small" overflowCount={99}>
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
        title={
          <div className="flex items-center justify-between w-full pr-6">
            <span className="text-lg font-semibold">Notifications</span>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllAsRead}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                disabled={loading}
              >
                Mark all as read
              </button>
            )}
          </div>
        }
        placement="right"
        onClose={() => setVisible(false)}
        open={visible}
        width={420}
        className="notification-drawer"
        styles={{
          body: { padding: 0 },
        }}
      >
        {/* Search and Filters */}
        <div className="p-4 border-b border-gray-100 bg-white sticky top-0 z-10">
          {/* Search Bar */}
          <div className="relative mb-4">
            <Input
              placeholder="Search notifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              prefix={<SearchOutlined className="text-gray-400" />}
              className="rounded-lg"
              size="large"
              allowClear
            />
          </div>

          {/* Filter Tags */}
          <div className="flex flex-wrap gap-2">
            {getFilterOptions().map((filter) => (
              <button
                key={filter.key}
                onClick={() => setSelectedFilter(filter.key)}
                className={`
                  inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium transition-colors
                  ${selectedFilter === filter.key ? filter.color : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}
                `}
              >
                {filter.label}
                {filter.count > 0 && (
                  <span className="ml-1.5 px-1.5 py-0.5 bg-white bg-opacity-70 rounded-full text-xs">
                    {filter.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications Content */}
        <div className="flex-1 overflow-auto">
          <Spin spinning={isLoading}>
            {Object.keys(groupedNotifications).length === 0 ? (
              <div className="flex flex-col items-center justify-center h-96 p-8">
                <Empty
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description={
                    <span className="text-gray-500">
                      {searchQuery ? 'No notifications found matching your search' : 'No notifications found'}
                    </span>
                  }
                />
              </div>
            ) : (
              <div className="p-4">
                {Object.entries(groupedNotifications).map(([category, categoryNotifications]) => (
                  <div key={category} className="mb-6">
                    {/* Category Header */}
                    <h3 className="text-sm font-medium text-gray-500 mb-3 sticky top-0 bg-white">{category}</h3>

                    {/* Notifications in Category */}
                    <div className="space-y-2">
                      {categoryNotifications.map((notification) => (
                        <div key={notification._id} className="group">
                          <NotificationItem notification={notification} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Load More / View All */}
            {hasMore && filteredNotifications.length > 0 && (
              <div className="p-4 border-t border-gray-100">
                <Button
                  type="text"
                  loading={loading}
                  onClick={() => setPage((prev) => prev + 1)}
                  className="w-full hover:bg-gray-50"
                >
                  Load More Notifications
                </Button>
              </div>
            )}

            {!hasMore && filteredNotifications.length > 0 && (
              <div className="p-4 border-t border-gray-100 text-center">
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  View all notifications
                </button>
              </div>
            )}
          </Spin>
        </div>
      </Drawer>
    </>
  );
};

export default NotificationDrawer;
