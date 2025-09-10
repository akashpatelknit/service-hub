import useModalHandler from '@/hooks/useModal';
import { Button, Space, Typography, Tag, Tooltip, Dropdown, Menu, Image, Switch } from 'antd';
import {
  EditOutlined,
  EyeOutlined,
  InboxOutlined,
  BarChartOutlined,
  EyeInvisibleOutlined,
  SendOutlined,
  CopyOutlined,
  MoreOutlined,
  CalendarOutlined,
  UsergroupAddOutlined,
  LinkOutlined,
  TrophyOutlined,
  BellOutlined,
  TagOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  GlobalOutlined,
  HomeOutlined,
  ShoppingOutlined,
} from '@ant-design/icons';
import DeleteWithConfirmation from '@/components/DeleteWithConfirmation';
import { useState } from 'react';
import { useMutate } from '@/hooks/useMutate';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';

const { Text } = Typography;

const useBannerContainer = () => {
  const navigate = useNavigate();
  const [isOpen, toggleModal] = useModalHandler();
  const [selectedBanner, setSelectedBanner] = useState(null);
  const { mutate } = useMutate('DELETE', {
    invalidateKeys: 'banners',
  });

  const getTypeColor = (type) => {
    const colors = {
      main_banner: 'blue',
      promotional: 'red',
      announcement: 'orange',
      category: 'green',
    };
    return colors[type] || 'default';
  };

  const getTypeIcon = (type) => {
    const icons = {
      main_banner: <HomeOutlined />,
      promotional: <TrophyOutlined />,
      announcement: <BellOutlined />,
      category: <TagOutlined />,
    };
    return icons[type] || <InboxOutlined />;
  };

  const getClickActionIcon = (actionType) => {
    const icons = {
      none: <EyeInvisibleOutlined />,
      external_link: <GlobalOutlined />,
      internal_navigation: <LinkOutlined />,
      product: <ShoppingOutlined />,
      category: <TagOutlined />,
    };
    return icons[actionType] || <LinkOutlined />;
  };

  const getStatusColor = (isActive, startDate, endDate) => {
    const now = new Date();
    const isWithinDateRange = startDate <= now && (!endDate || endDate >= now);

    if (!isActive) return 'default';
    if (!isWithinDateRange) return 'orange';
    return 'green';
  };

  const getStatusText = (isActive, startDate, endDate) => {
    const now = new Date();
    const isWithinDateRange = startDate <= now && (!endDate || endDate >= now);

    if (!isActive) return 'INACTIVE';
    if (startDate > now) return 'SCHEDULED';
    if (endDate && endDate < now) return 'EXPIRED';
    if (isWithinDateRange) return 'ACTIVE';
    return 'INACTIVE';
  };

  const getClickThroughRate = (clicks, impressions) => {
    if (impressions === 0) return 0;
    return ((clicks / impressions) * 100).toFixed(2);
  };

  const formatDate = (date) => {
    if (!date) return 'No end date';
    return dayjs(date).format('MMM DD, YYYY');
  };

  const columns = [
    // Banner Info
    {
      title: 'Banner',
      key: 'banner',
      width: 280,
      fixed: 'left',
      render: (_, record) => (
        <div className="flex items-start gap-3">
          <div className="relative">
            <Image
              width={60}
              height={40}
              src={record.imageUrl}
              alt={record.imageAlt || record.title}
              className="rounded-lg object-cover border border-gray-200"
              fallback="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA2MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik0yMCAxNUg0MFYyNUgyMFYxNVoiIGZpbGw9IiNEOUQ5RDkiLz4KPC9zdmc+"
            />
          </div>
          <div className="flex-1 min-w-0">
            <Text
              className="text-[#1976D2] font-medium cursor-pointer hover:underline block truncate"
              onClick={() => navigate(`/banners/${record._id}`)}
            >
              {record.title}
            </Text>
            {record.subtitle && <Text className="text-sm text-gray-600 block truncate">{record.subtitle}</Text>}
            <div className="flex items-center gap-2 mt-1">
              <Text className="text-xs text-gray-500">Pos: {record.position}</Text>
              {record.clickAction?.type !== 'none' && (
                <Tooltip title={`Click Action: ${record.clickAction.type}`}>
                  {getClickActionIcon(record.clickAction.type)}
                </Tooltip>
              )}
            </div>
          </div>
        </div>
      ),
    },

    {
      title: 'Status',
      key: 'status',
      width: 120,
      render: (_, record) => {
        const statusColor = getStatusColor(record.isActive, record.startDate, record.endDate);
        const statusText = getStatusText(record.isActive, record.startDate, record.endDate);

        return (
          <div className="space-y-1 flex items-center gap-3">
            <Tag color={statusColor} size="small">
              {statusText}
            </Tag>
          </div>
        );
      },
      filters: [
        {
          text: 'Active',
          value: 'ACTIVE',
        },
        {
          text: 'Inactive',
          value: 'INACTIVE',
        },
        {
          text: 'Scheduled',
          value: 'SCHEDULED',
        },
        {
          text: 'Expired',
          value: 'EXPIRED',
        },
      ],
      filterMode: 'menu', // simple dropdown filter
      filterSearch: true,
      onFilter: (value, record) => {
        const statusText = getStatusText(record.isActive, record.startDate, record.endDate);
        return statusText === value;
      },
    },

    // Date Range
    {
      title: 'Schedule',
      key: 'schedule',
      width: 180,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1">
            <CalendarOutlined className="text-green-500 text-xs" />
            <Text className="text-xs">Start: {formatDate(record.startDate)}</Text>
          </div>
          <div className="flex items-center gap-1">
            <CalendarOutlined className="text-red-500 text-xs" />
            <Text className="text-xs">End: {formatDate(record.endDate)}</Text>
          </div>
          {record.endDate && (
            <Text className="text-xs text-gray-500">{dayjs(record.endDate).diff(dayjs(), 'days')} days left</Text>
          )}
        </div>
      ),
    },

    // Target Audience
    {
      title: 'Audience',
      key: 'audience',
      width: 160,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1">
            <UsergroupAddOutlined className="text-blue-500 text-xs" />
            <Text className="text-xs">{record.targetAudience?.userTypes?.join(', ') || 'All'}</Text>
          </div>
          {record.targetAudience?.locations?.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {record.targetAudience.locations.slice(0, 2).map((location, index) => (
                <Tag key={index} size="small" color="geekblue">
                  {location}
                </Tag>
              ))}
              {record.targetAudience.locations.length > 2 && (
                <Tag size="small" color="default">
                  +{record.targetAudience.locations.length - 2}
                </Tag>
              )}
            </div>
          )}
          {record.targetAudience?.ageRange && (
            <Text className="text-xs text-gray-500">
              Age: {record.targetAudience.ageRange.min}-{record.targetAudience.ageRange.max}
            </Text>
          )}
        </div>
      ),
    },

    // Analytics - Views
    {
      title: 'Views',
      key: 'views',
      width: 80,
      render: (_, record) => (
        <div className="text-center">
          <EyeOutlined className="text-blue-500 mb-1" />
          <Text className="text-sm block font-semibold">{record.analytics?.views || 0}</Text>
        </div>
      ),
    },

    // Analytics - Impressions
    {
      title: 'Impressions',
      key: 'impressions',
      width: 90,
      render: (_, record) => (
        <div className="text-center">
          <BarChartOutlined className="text-green-500 mb-1" />
          <Text className="text-sm block font-semibold">{record.analytics?.impressions || 0}</Text>
        </div>
      ),
    },

    // Analytics - Clicks
    {
      title: 'Clicks',
      key: 'clicks',
      width: 80,
      render: (_, record) => (
        <div className="text-center">
          <LinkOutlined className="text-orange-500 mb-1" />
          <Text className="text-sm block font-semibold">{record.analytics?.clicks || 0}</Text>
        </div>
      ),
    },

    // Click Through Rate
    {
      title: 'CTR',
      key: 'ctr',
      width: 80,
      render: (_, record) => {
        const ctr = getClickThroughRate(record.analytics?.clicks || 0, record.analytics?.impressions || 0);
        const ctrColor = ctr > 5 ? 'text-green-600' : ctr > 2 ? 'text-orange-600' : 'text-red-600';

        return (
          <div className="text-center">
            <TrophyOutlined className="text-yellow-500 mb-1" />
            <Text className={`text-sm block font-semibold ${ctrColor}`}>{ctr}%</Text>
          </div>
        );
      },
    },

    // Quick Actions
    {
      title: 'Quick Actions',
      key: 'quickActions',
      width: 140,
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="View Details">
            <Button
              icon={<EyeOutlined />}
              size="small"
              type="text"
              onClick={() => navigate(`/banners/${record._id}`)}
            />
          </Tooltip>
          <Tooltip title="Edit Banner">
            <Button
              icon={<EditOutlined />}
              size="small"
              type="text"
              onClick={() => {
                setSelectedBanner(record);
                toggleModal();
              }}
            />
          </Tooltip>
          <Tooltip title="Analytics">
            <Button
              icon={<BarChartOutlined />}
              size="small"
              type="text"
              onClick={() => navigate(`/banners/${record._id}/analytics`)}
            />
          </Tooltip>
          <DeleteWithConfirmation
            title="banner"
            onConfirm={() => mutate({ endpoint: `/banner/delete/${record._id}` })}
            size="small"
          />
        </Space>
      ),
    },

    // More Actions
    {
      title: 'More',
      key: 'moreActions',
      width: 80,
      fixed: 'right',
      render: (_, record) => (
        <Dropdown
          overlay={
            <Menu>
              <Menu.Item key="duplicate" icon={<CopyOutlined />} onClick={() => handleDuplicate(record)}>
                Duplicate
              </Menu.Item>
              <Menu.Item
                key="toggle-status"
                icon={record.isActive ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                onClick={() => handleToggleStatus(record)}
              >
                {record.isActive ? 'Deactivate' : 'Activate'}
              </Menu.Item>
              <Menu.Item key="schedule" icon={<CalendarOutlined />} onClick={() => handleSchedule(record)}>
                Edit Schedule
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item key="preview" icon={<EyeOutlined />} onClick={() => handlePreview(record)}>
                Preview
              </Menu.Item>
              <Menu.Item
                key="analytics"
                icon={<BarChartOutlined />}
                onClick={() => navigate(`/banners/${record._id}/analytics`)}
              >
                Detailed Analytics
              </Menu.Item>
              <Menu.Item key="test-click" icon={<LinkOutlined />} onClick={() => handleTestClick(record)}>
                Test Click Action
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item key="export" icon={<SendOutlined />} onClick={() => handleExport(record)}>
                Export Data
              </Menu.Item>
            </Menu>
          }
          trigger={['click']}
          placement="bottomRight"
        >
          <Button size="small" type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  // Action Handlers
  const handleDuplicate = (banner) => {
    console.log('Duplicating banner:', banner._id);
    // Implementation for duplicating banner
  };

  const handleToggleStatus = (banner) => {
    console.log('Toggling status for banner:', banner._id);
    // Implementation for toggling banner status
  };

  const handleSchedule = (banner) => {
    console.log('Editing schedule for banner:', banner._id);
    // Implementation for editing banner schedule
  };

  const handlePreview = (banner) => {
    console.log('Previewing banner:', banner._id);
    // Implementation for previewing banner
  };

  const handleTestClick = (banner) => {
    console.log('Testing click action for banner:', banner._id);
    // Implementation for testing click action
  };

  const handleExport = (banner) => {
    console.log('Exporting data for banner:', banner._id);
    // Implementation for exporting banner data
  };

  // Additional helper functions
  const getBannerPerformanceStatus = (record) => {
    const ctr = getClickThroughRate(record.analytics?.clicks || 0, record.analytics?.impressions || 0);

    if (ctr > 5) return { status: 'excellent', color: 'green' };
    if (ctr > 2) return { status: 'good', color: 'orange' };
    return { status: 'needs-improvement', color: 'red' };
  };

  const getExpiryWarning = (endDate) => {
    if (!endDate) return null;
    const daysLeft = dayjs(endDate).diff(dayjs(), 'days');
    if (daysLeft <= 7 && daysLeft > 0) return 'warning';
    if (daysLeft <= 0) return 'expired';
    return null;
  };

  const sortedColumns = columns.map((col) => {
    if (col.key === 'schedule' || col.key === 'ctr') {
      return {
        ...col,
        sorter: (a, b) => {
          if (col.key === 'schedule') {
            return new Date(a.startDate) - new Date(b.startDate);
          }
          if (col.key === 'ctr') {
            const ctrA = getClickThroughRate(a.analytics?.clicks || 0, a.analytics?.impressions || 0);
            const ctrB = getClickThroughRate(b.analytics?.clicks || 0, b.analytics?.impressions || 0);
            return parseFloat(ctrA) - parseFloat(ctrB);
          }
          return 0;
        },
      };
    }
    return col;
  });

  return {
    isOpen,
    toggleModal,
    columns: sortedColumns,
    selectedBanner,
    setSelectedBanner,
    // Helper functions
    getTypeColor,
    getTypeIcon,
    getClickActionIcon,
    getStatusColor,
    getStatusText,
    getClickThroughRate,
    formatDate,
    getBannerPerformanceStatus,
    getExpiryWarning,
    // Action handlers
    handleDuplicate,
    handleToggleStatus,
    handleSchedule,
    handlePreview,
    handleTestClick,
    handleExport,
  };
};

export default useBannerContainer;
