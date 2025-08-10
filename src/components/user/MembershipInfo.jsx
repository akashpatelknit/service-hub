import React from 'react';
import { Tag, Typography } from 'antd';
import { isArray } from 'lodash';

const { Text } = Typography;

const MembershipInfo = ({ user }) => (
  <div className="space-y-1">
    <Tag color={user.membershipType === 'Premium' ? 'gold' : 'blue'} className="mb-1">
      {user.membershipType}
    </Tag>
    {isArray(user?.addresses) && (
      <>
        <div className="text-xs text-gray-500">
          {user?.addresses?.length} address{user.addresses.length > 1 ? 'es' : ''}
        </div>
        <div className="text-xs text-gray-500">
          {user.fcmTokens.filter((token) => token?.isActive).length} device
          {user.fcmTokens.filter((token) => token?.isActive).length !== 1 ? 's' : ''}
        </div>
      </>
    )}
  </div>
);

export default MembershipInfo;
