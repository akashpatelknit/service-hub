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
  CalendarOutlined,
  IdcardOutlined,
  DollarCircleOutlined,
} from '@ant-design/icons';
import moment from 'moment';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';
import { useMutate } from '@/hooks/useMutate';

// Shared clean-list row: circular icon avatar, small red unread dot, title +
// inline description, "date • relative time" footer, thin bottom divider —
// no card background/left-border accents.
const NotificationRow = ({ icon, iconBg, iconColor, isRead, title, description, date, onClick, actions }) => (
  <div
    onClick={onClick}
    className={`group flex items-start gap-3 py-3 border-b border-line dark:border-line-dark last:border-b-0 transition-theme ${onClick ? 'cursor-pointer hover:bg-surface-hover dark:hover:bg-surface-dark-hover' : ''}`}
  >
    <div className="relative flex-shrink-0">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${iconBg}`}>
        <span className={iconColor}>{icon}</span>
      </div>
      {!isRead && (
        <span className="absolute -top-0.5 -left-0.5 w-2.5 h-2.5 rounded-full bg-danger dark:bg-danger-dark ring-2 ring-surface dark:ring-surface-dark" />
      )}
    </div>
    <div className="flex-1 min-w-0 pt-0.5">
      <p className="text-sm leading-5 text-ink-primary dark:text-ink-primary-dark">
        <span className="font-semibold">{title}</span>
        {description && <span className="font-normal"> — {description}</span>}
      </p>
      <p className="text-xs text-ink-muted dark:text-ink-muted-dark mt-1">{date}</p>
    </div>
    {actions && <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">{actions}</div>}
  </div>
);

const formatWhen = (date) => `${moment(date).format('Do MMM, YYYY')} • ${moment(date).fromNow()}`;

const LIVE_TYPE_CONFIG = {
  booking: {
    icon: <CalendarOutlined />,
    iconBg: 'bg-primary-subtle dark:bg-primary-dark-subtle',
    iconColor: 'text-primary-subtle-text dark:text-primary-dark-subtle-text',
  },
  kyc: {
    icon: <IdcardOutlined />,
    iconBg: 'bg-warning-subtle dark:bg-warning-dark-subtle',
    iconColor: 'text-warning-subtle-text dark:text-warning-dark-subtle-text',
  },
  payment: {
    icon: <DollarCircleOutlined />,
    iconBg: 'bg-accent-subtle dark:bg-accent-dark-subtle',
    iconColor: 'text-accent-subtle-text dark:text-accent-dark-subtle-text',
  },
};

const LiveNotificationItem = ({ item, onClick }) => {
  const typeInfo = LIVE_TYPE_CONFIG[item.type] || LIVE_TYPE_CONFIG.booking;

  return (
    <NotificationRow
      icon={typeInfo.icon}
      iconBg={typeInfo.iconBg}
      iconColor={typeInfo.iconColor}
      isRead={item.isRead}
      title={item.title}
      description={item.description}
      date={formatWhen(item.createdAt)}
      onClick={() => onClick(item)}
    />
  );
};

const NotificationDrawer = ({
  data,
  setPage,
  selectedFilter,
  setSelectedFilter,
  searchQuery,
  setSearchQuery,
  isLoading,
  liveNotifications = [],
  liveUnreadCount = 0,
  isLiveConnected = false,
  onLiveItemClick = () => {},
  onMarkAllLiveAsRead = () => {},
}) => {
  const [visible, setVisible] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const { mutate } = useMutate('DELETE');
  const { mutate: patch } = useMutate('PATCH');

  useEffect(() => {
    if (data?.notifications) {
      setNotifications(data.notifications.filter((n) => !n.isDelete));
      setHasMore(data.hasMore || false);
    }
  }, [data]);

  const getNotificationTypeInfo = (type) => {
    const configs = {
      user: {
        icon: <UserOutlined />,
        iconBg: 'bg-primary-subtle dark:bg-primary-dark-subtle',
        iconColor: 'text-primary-subtle-text dark:text-primary-dark-subtle-text',
        label: 'User',
      },
      vendor: {
        icon: <ShopOutlined />,
        iconBg: 'bg-secondary-subtle dark:bg-secondary-dark-subtle',
        iconColor: 'text-secondary-subtle-text dark:text-secondary-dark-subtle-text',
        label: 'Vendor',
      },
      admin: {
        icon: <CrownOutlined />,
        iconBg: 'bg-warning-subtle dark:bg-warning-dark-subtle',
        iconColor: 'text-warning-subtle-text dark:text-warning-dark-subtle-text',
        label: 'Admin',
      },
      all: {
        icon: <TeamOutlined />,
        iconBg: 'bg-accent-subtle dark:bg-accent-dark-subtle',
        iconColor: 'text-accent-subtle-text dark:text-accent-dark-subtle-text',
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
        color: 'bg-surface-sunken dark:bg-surface-dark-sunken text-ink-secondary dark:text-ink-secondary-dark',
      },
      {
        key: 'user',
        label: 'User',
        count: allNotifications.filter((n) => n.type === 'user').length,
        color: 'bg-primary-subtle dark:bg-primary-dark-subtle text-primary-subtle-text dark:text-primary-dark-subtle-text',
      },
      {
        key: 'vendor',
        label: 'Vendor',
        count: allNotifications.filter((n) => n.type === 'vendor').length,
        color:
          'bg-secondary-subtle dark:bg-secondary-dark-subtle text-secondary-subtle-text dark:text-secondary-dark-subtle-text',
      },
      {
        key: 'admin',
        label: 'Admin',
        count: allNotifications.filter((n) => n.type === 'admin').length,
        color: 'bg-warning-subtle dark:bg-warning-dark-subtle text-warning-subtle-text dark:text-warning-dark-subtle-text',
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
    const typeInfo = getNotificationTypeInfo(notification.type);

    return (
      <NotificationRow
        icon={typeInfo.icon}
        iconBg={typeInfo.iconBg}
        iconColor={typeInfo.iconColor}
        isRead={notification.isRead}
        title={notification.title}
        description={notification.description}
        date={formatWhen(notification.createdAt)}
        actions={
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
            <Button size="small" type="text" icon={<MoreOutlined />} />
          </Dropdown>
        }
      />
    );
  };

  // Search handler with debounce
  useEffect(() => {
    const delayedSearch = setTimeout(() => {
      setPage(1);
    }, 500);

    return () => clearTimeout(delayedSearch);
  }, [searchQuery]);

  const totalUnreadCount = unreadCount + liveUnreadCount;

  const handleMarkAllAsReadCombined = async () => {
    await handleMarkAllAsRead();
    onMarkAllLiveAsRead();
  };

  return (
    <>
      {/* Notification Bell Button */}
      <Tooltip title="Notifications">
        <span className="relative inline-block">
          <Badge count={totalUnreadCount} size={totalUnreadCount < 10 ? 'small' : 'large'} overflowCount={99}>
            <Button
              type="text"
              size="large"
              className="flex items-center justify-center bg-surface-sunken dark:bg-surface-dark-sunken rounded-btn transition-theme hover:bg-surface-hover dark:hover:bg-surface-dark-hover"
              icon={<BellOutlined className="text-ink-secondary dark:text-ink-secondary-dark" style={{ fontSize: 18 }} />}
              onClick={() => setVisible(true)}
            />
          </Badge>
          {/* Live-connection indicator — subtle dot, not a banner */}
          <span
            title={isLiveConnected ? 'Live updates connected' : 'Live updates disconnected'}
            className={`absolute bottom-0.5 right-0.5 w-1.5 h-1.5 rounded-full border border-white ${isLiveConnected ? 'bg-green-500' : 'bg-gray-400'}`}
          />
        </span>
      </Tooltip>

      {/* Notification Drawer */}
      <Drawer
        title={
          <div className="flex items-center justify-between w-full pr-6">
            <span className="text-lg font-semibold text-ink-primary dark:text-ink-primary-dark">Notifications</span>
            {totalUnreadCount > 0 && (
              <button
                onClick={handleMarkAllAsReadCombined}
                className="text-sm text-ink-link dark:text-ink-link-dark hover:underline font-medium"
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
        <div className="p-4 border-b border-line dark:border-line-dark bg-surface dark:bg-surface-dark sticky top-0 z-10 transition-theme">
          {/* Search Bar */}
          <div className="relative mb-4">
            <Input
              placeholder="Search notifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              prefix={<SearchOutlined className="text-ink-muted dark:text-ink-muted-dark" />}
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
                  inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium transition-theme
                  ${selectedFilter === filter.key ? filter.color : 'bg-surface-sunken dark:bg-surface-dark-sunken text-ink-secondary dark:text-ink-secondary-dark hover:bg-surface-hover dark:hover:bg-surface-dark-hover'}
                `}
              >
                {filter.label}
                {filter.count > 0 && (
                  <span className="ml-1.5 px-1.5 py-0.5 bg-surface dark:bg-surface-dark bg-opacity-70 rounded-full text-xs">
                    {filter.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications Content */}
        <div className="flex-1 overflow-auto bg-surface dark:bg-surface-dark transition-theme">
          {liveNotifications.length > 0 && (
            <div className="p-4 pb-0">
              <h3 className="text-sm font-medium text-ink-muted dark:text-ink-muted-dark mb-1">Live</h3>
              <div>
                {liveNotifications.map((item) => (
                  <LiveNotificationItem key={item.id} item={item} onClick={onLiveItemClick} />
                ))}
              </div>
            </div>
          )}

          <Spin spinning={isLoading}>
            {Object.keys(groupedNotifications).length === 0 ? (
              liveNotifications.length === 0 && (
                <div className="flex flex-col items-center justify-center h-96 p-8">
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description={
                      <span className="text-ink-muted dark:text-ink-muted-dark">
                        {searchQuery ? 'No notifications found matching your search' : 'No new notifications'}
                      </span>
                    }
                  />
                </div>
              )
            ) : (
              <div className="p-4">
                {Object.entries(groupedNotifications).map(([category, categoryNotifications]) => (
                  <div key={category} className="mb-6">
                    {/* Category Header */}
                    <h3 className="text-sm font-medium text-ink-muted dark:text-ink-muted-dark mb-3 sticky top-0 bg-surface dark:bg-surface-dark transition-theme">
                      {category}
                    </h3>

                    {/* Notifications in Category */}
                    <div>
                      {categoryNotifications.map((notification) => (
                        <NotificationItem key={notification._id} notification={notification} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Load More / View All */}
            {hasMore && filteredNotifications.length > 0 && (
              <div className="p-4 border-t border-line dark:border-line-dark">
                <Button
                  type="text"
                  loading={loading}
                  onClick={() => setPage((prev) => prev + 1)}
                  className="w-full hover:bg-surface-hover dark:hover:bg-surface-dark-hover"
                >
                  Load More Notifications
                </Button>
              </div>
            )}

            {!hasMore && filteredNotifications.length > 0 && (
              <div className="p-4 border-t border-line dark:border-line-dark text-center">
                <button className="text-sm text-ink-link dark:text-ink-link-dark hover:underline font-medium">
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
