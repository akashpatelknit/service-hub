import React, { useState, useEffect } from 'react';
import { Badge, Tooltip, Button } from 'antd';
import { BellOutlined } from '@ant-design/icons';

const NotificationBell = ({ onNotificationClick }) => {
  const [unreadCount, setUnreadCount] = useState(0);

  // Fetch unread count
  const fetchUnreadCount = async () => {
    try {
      const response = await fetch('/api/notifications/unread-count', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json',
        },
      });
      const data = await response.json();
      if (data.success) {
        setUnreadCount(data.data.count);
      }
    } catch (error) {
      console.error('Failed to fetch unread count:', error);
    }
  };

  useEffect(() => {
    fetchUnreadCount();

    // Poll for updates every 30 seconds
    const interval = setInterval(fetchUnreadCount, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Tooltip title="Notifications" placement="bottom">
      <div className="relative">
        <Badge count={unreadCount} size="small" overflowCount={99} className="cursor-pointer">
          <Button
            type="text"
            size="large"
            onClick={onNotificationClick}
            className="flex items-center justify-center w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg transition-all duration-200 border-0 shadow-sm hover:shadow-md"
            icon={
              <BellOutlined
                className={`text-gray-600 transition-colors duration-200 ${
                  unreadCount > 0 ? 'text-blue-600' : 'text-gray-600'
                }`}
                style={{ fontSize: 18 }}
              />
            }
          />
        </Badge>

        {/* Animated pulse for new notifications */}
        {unreadCount > 0 && (
          <div className="absolute -top-1 -right-1">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <div className="absolute top-0 left-0 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
          </div>
        )}
      </div>
    </Tooltip>
  );
};

export default NotificationBell;
