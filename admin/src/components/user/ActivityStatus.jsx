import React from 'react';
import { Badge, Typography } from 'antd';
import { BiStar, BiMoney } from 'react-icons/bi';
import { FiGift } from 'react-icons/fi';

const { Text } = Typography;

const ActivityStatus = ({ user = {} }) => {
  const totalBookings = Number(user?.totalBookings) || 0;
  const totalSpent = Number(user?.totalSpent) || 0;
  const referralReward = Number(user?.referralReward) || 0;

  const getActivityBadge = () => {
    const now = new Date();

    if (!user?.lastActive) {
      return <Badge status="default" text="No Activity" />;
    }

    const lastActiveDate = new Date(user.lastActive);
    if (isNaN(lastActiveDate.getTime())) {
      return <Badge status="default" text="Invalid Date" />;
    }

    const diffInHours = (now - lastActiveDate) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return <Badge status="processing" text="Online" />;
    } else if (diffInHours < 24) {
      return <Badge status="success" text="Recent" />;
    } else if (diffInHours < 168) {
      return <Badge status="warning" text="This Week" />;
    } else {
      return <Badge status="default" text="Inactive" />;
    }
  };

  return (
    <div className="space-y-1">
      {getActivityBadge()}

      {/* Bookings */}
      <div className="flex items-center gap-2">
        <BiStar size={14} className="text-yellow-500" />
        <Text className="text-sm">
          {totalBookings} booking{totalBookings !== 1 ? 's' : ''}
        </Text>
      </div>

      {/* Total Spent */}
      <div className="flex items-center gap-2">
        <BiMoney size={14} className="text-green-500" />
        <Text className="text-sm">₹{totalSpent.toLocaleString()}</Text>
      </div>

      {/* Rewards */}
      <div className="flex items-center gap-2">
        <FiGift size={14} className="text-purple-500" />
        <Text className="text-sm">₹{referralReward.toLocaleString()} rewards</Text>
      </div>
    </div>
  );
};

export default ActivityStatus;
