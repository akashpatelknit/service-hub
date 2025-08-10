import React from 'react';
import { Typography } from 'antd';
import { BiPhone, BiCalendar } from 'react-icons/bi';
import { MdOutlineLocationOn } from 'react-icons/md';

const { Text } = Typography;

const UserContact = ({ user = {} }) => {
  const phoneNumber = user?.phoneNumber || 'N/A';

  const firstAddress = Array.isArray(user?.addresses) && user.addresses.length > 0 ? user.addresses[0] : {};

  const area = firstAddress?.area || '';
  const city = firstAddress?.city || '';

  let joinedDate = '';
  if (user?.joinedDate) {
    const parsedDate = new Date(user.joinedDate);
    if (!isNaN(parsedDate.getTime())) {
      joinedDate = parsedDate.toLocaleDateString();
    }
  }

  return (
    <div className="space-y-1">
      {/* Phone */}
      <div className="flex items-center gap-2">
        <BiPhone size={14} className="text-gray-500" />
        <Text className="text-sm">{phoneNumber}</Text>
      </div>

      {/* Location */}
      <div className="flex items-center gap-2">
        <MdOutlineLocationOn size={14} className="text-gray-500" />
        <Text className="text-sm text-gray-600 truncate">
          {area}, {city}
        </Text>
      </div>

      {/* Joined Date */}
      <div className="flex items-center gap-2">
        <BiCalendar size={14} className="text-gray-500" />
        <Text className="text-xs text-gray-500">Joined {joinedDate}</Text>
      </div>
    </div>
  );
};

export default UserContact;
