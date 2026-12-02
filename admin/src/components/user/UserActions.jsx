import React from 'react';
import { Button, Dropdown, Menu, Space, Tooltip } from 'antd';
import { BiUser, BiPhone, BiMessage, BiDotsVerticalRounded, BiEdit, BiCheck, BiBlock } from 'react-icons/bi';
import { useNavigate } from 'react-router-dom';

const UserActions = ({ user, onUserClick, onCallUser, onMessageUser }) => {
  const navigate = useNavigate();
  const actionMenu = (
    <Menu>
      <Menu.Item key="edit" icon={<BiEdit />}>
        Edit User
      </Menu.Item>
      <Menu.Item key="verify" icon={<BiCheck />}>
        Mark as Verified
      </Menu.Item>
      <Menu.Item key="block" icon={<BiBlock />} danger>
        Block User
      </Menu.Item>
    </Menu>
  );

  return (
    <Space>
      <Tooltip title="View Profile">
        <Button
          type="text"
          size="small"
          icon={<BiUser />}
          onClick={() => navigate(`/users/${user?._id}`)}
          className="text-blue-600"
        />
      </Tooltip>
      <Tooltip title="Call User">
        <Button
          type="text"
          size="small"
          icon={<BiPhone />}
          onClick={() => onCallUser(user)}
          className="text-green-600"
        />
      </Tooltip>
      <Tooltip title="Send Message">
        <Button
          type="text"
          size="small"
          icon={<BiMessage />}
          onClick={() => onMessageUser(user)}
          className="text-purple-600"
        />
      </Tooltip>
      <Dropdown overlay={actionMenu} trigger={['click']}>
        <Button type="text" size="small" icon={<BiDotsVerticalRounded />} className="text-gray-600" />
      </Dropdown>
    </Space>
  );
};

export default UserActions;
