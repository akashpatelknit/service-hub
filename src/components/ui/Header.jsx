import React from 'react';
import { Button, Space, Typography } from 'antd';
import { SafetyOutlined, ExportOutlined, PlusOutlined, DownloadOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Header = ({
  title = 'Page Title',
  description = 'Page description goes here',
  icon: IconComponent = SafetyOutlined,
  titleColor = '#1976D2',
  actions = [],
}) => {
  // Default actions if none provided
  const defaultActions = [
    {
      key: 'export',
      label: 'Export Data',
      icon: <ExportOutlined />,
      onClick: () => console.log('Export clicked'),
      type: 'default',
    },
  ];

  const displayActions = actions.length > 0 ? actions : defaultActions;

  return (
    <div className="flex justify-between items-start mb-6">
      <div className="flex-1">
        <Title level={2} className="!mb-1 flex items-center gap-3" style={{ color: titleColor }}>
          <IconComponent style={{ fontSize: '28px' }} />
          {title}
        </Title>
        <Text className="text-gray-600 text-base">{description}</Text>
      </div>
      <Space className="ml-4">
        {displayActions.map((action) => (
          <Button
            key={action.key}
            icon={action.icon}
            onClick={action.onClick}
            type={action.type || 'default'}
            className="flex items-center"
            {...action.buttonProps}
          >
            {action.label}
          </Button>
        ))}
      </Space>
    </div>
  );
};

export default Header;
