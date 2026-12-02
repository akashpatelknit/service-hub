import { Avatar, Tag, Typography } from 'antd';
import { MdOutlineVerified } from 'react-icons/md';

const { Text } = Typography;

const UserAvatar = ({ user, onUserClick }) => (
  <div className="flex items-center gap-3">
    <div className="relative">
      <Avatar size={45} src={user.avatar} className="border-2 border-blue-100">
        {user.firstName[0]}
        {user.lastName[0]}
      </Avatar>
      {user.isVerified && (
        <MdOutlineVerified className="absolute -bottom-1 -right-1 text-green-600 bg-white rounded-full" size={16} />
      )}
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2 mb-1">
        <Text
          className="text-[#1976D2] font-semibold cursor-pointer hover:underline truncate"
          onClick={() => onUserClick(user)}
        >
          {user.firstName} {user.lastName}
        </Text>
        {user.roles.includes('premium') && (
          <Tag color="gold" className="text-xs px-1">
            Premium
          </Tag>
        )}
      </div>
      <Text className="text-gray-600 text-sm block truncate">@{user.userName}</Text>
      <Text className="text-gray-500 text-xs block truncate">{user.email}</Text>
    </div>
  </div>
);

export default UserAvatar;
