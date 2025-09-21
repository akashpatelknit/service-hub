import useModalHandler from '@/hooks/useModal';
import { Button, Space, Typography, Tag, Tooltip, Dropdown, Menu, Switch } from 'antd';

import {
  EditOutlined,
  EyeOutlined,
  CalendarOutlined,
  DollarOutlined,
  MoreOutlined,
  CopyOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  GiftOutlined,
  BarChartOutlined,
  UserOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import DeleteWithConfirmation from '@/components/DeleteWithConfirmation';
import { useState } from 'react';
import { useMutate } from '@/hooks/useMutate';

const { Text } = Typography;

const useMembershipPlanContainer = () => {
  const [isOpen, toggleModal] = useModalHandler();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const { mutate } = useMutate('DELETE', {
    invalidateKeys: 'membership-plans',
  });

  const getStatusColor = (isActive) => {
    return isActive ? 'green' : 'red';
  };

  const getStatusIcon = (isActive) => {
    return isActive ? <CheckCircleOutlined /> : <CloseCircleOutlined />;
  };

  const getPriceDisplay = (price) => {
    if (price === 0) return 'Free';
    return `₹${price.toLocaleString('en-IN')}`;
  };

  const getDurationDisplay = (durationInDays) => {
    if (durationInDays < 30) {
      return `${durationInDays} days`;
    } else if (durationInDays < 365) {
      const months = Math.round(durationInDays / 30);
      return `${months} month${months > 1 ? 's' : ''}`;
    } else {
      const years = Math.round(durationInDays / 365);
      return `${years} year${years > 1 ? 's' : ''}`;
    }
  };

  const getPriceColor = (price) => {
    if (price === 0) return 'green';
    if (price < 500) return 'blue';
    if (price < 1000) return 'orange';
    return 'purple';
  };

  const formatBenefits = (benefits) => {
    if (!benefits || benefits.length === 0) return '-';
    return benefits.slice(0, 3).join(', ') + (benefits.length > 3 ? '...' : '');
  };

  const columns = [
    // Plan Information
    {
      title: 'Plan Details',
      key: 'planDetails',
      width: 250,
      fixed: 'left',
      render: (_, record) => (
        <div className="space-y-2">
          <div>
            <Text
              className="text-[#1976D2] font-medium cursor-pointer hover:underline block"
              onClick={() => navigate(`/membership-plans/${record._id}`)}
            >
              {record.name}
            </Text>
            <Text className="text-xs text-gray-500">Slug: {record.slug}</Text>
          </div>
          {record.description && (
            <Text className="text-sm text-gray-600 block">
              {record.description.length > 80 ? `${record.description.substring(0, 80)}...` : record.description}
            </Text>
          )}
        </div>
      ),
    },

    // Price
    {
      title: 'Price',
      key: 'price',
      width: 120,
      sorter: (a, b) => a.price - b.price,
      render: (_, record) => (
        <div className="text-center">
          <Tag color={getPriceColor(record.price)} className="text-lg font-semibold px-3 py-1">
            {getPriceDisplay(record.price)}
          </Tag>
          {record.price > 0 && (
            <div className="text-xs text-gray-500 mt-1">₹{(record.price / record.durationInDays).toFixed(1)}/day</div>
          )}
        </div>
      ),
    },

    // Duration
    {
      title: 'Duration',
      key: 'duration',
      width: 100,
      sorter: (a, b) => a.durationInDays - b.durationInDays,
      render: (_, record) => (
        <div className="text-center">
          <div className="flex items-center justify-center gap-1">
            <CalendarOutlined className="text-blue-500" />
            <Text className="font-medium">{getDurationDisplay(record.durationInDays)}</Text>
          </div>
          <Text className="text-xs text-gray-500">{record.durationInDays} days</Text>
        </div>
      ),
    },

    // Benefits
    {
      title: 'Benefits',
      key: 'benefits',
      width: 200,
      render: (_, record) => (
        <div>
          {record.benefits && record.benefits.length > 0 ? (
            <Tooltip
              title={
                <ul className="list-disc list-inside">
                  {record.benefits.map((benefit, index) => (
                    <li key={index}>{benefit}</li>
                  ))}
                </ul>
              }
            >
              <div>
                <Text className="text-sm">{formatBenefits(record.benefits)}</Text>
                <div className="flex items-center gap-1 mt-1">
                  <GiftOutlined className="text-green-500 text-xs" />
                  <Text className="text-xs text-gray-500">
                    {record.benefits.length} benefit{record.benefits.length > 1 ? 's' : ''}
                  </Text>
                </div>
              </div>
            </Tooltip>
          ) : (
            <Text className="text-gray-400 text-sm">No benefits listed</Text>
          )}
        </div>
      ),
    },

    // Active Members (Mock count)
    {
      title: 'Active Members',
      key: 'activeMembers',
      width: 120,
      render: (_, record) => (
        <div className="text-center">
          <div className="flex items-center justify-center gap-1">
            <UserOutlined className="text-blue-500" />
            <Text className="font-semibold">{Math.floor(Math.random() * 500)}</Text>
          </div>
          <Text className="text-xs text-gray-500">members</Text>
        </div>
      ),
    },

    // Revenue (Mock calculation)
    {
      title: 'Est. Revenue',
      key: 'revenue',
      width: 120,
      render: (_, record) => {
        const mockMembers = Math.floor(Math.random() * 500);
        const revenue = record.price * mockMembers;
        return (
          <div className="text-center">
            <div className="flex items-center justify-center gap-1">
              <DollarOutlined className="text-green-500" />
              <Text className="font-semibold text-green-600">₹{revenue.toLocaleString('en-IN')}</Text>
            </div>
            <Text className="text-xs text-gray-500">monthly</Text>
          </div>
        );
      },
    },

    // Status
    {
      title: 'Status',
      key: 'status',
      width: 100,
      filters: [
        { text: 'Active', value: true },
        { text: 'Inactive', value: false },
      ],
      onFilter: (value, record) => record.isActive === value,
      render: (_, record) => (
        <div className="flex items-center justify-center gap-2">
          {getStatusIcon(record.isActive)}
          <Tag color={getStatusColor(record.isActive)}>{record.isActive ? 'Active' : 'Inactive'}</Tag>
        </div>
      ),
    },

    // Toggle Active Status
    {
      title: 'Active',
      key: 'toggleActive',
      width: 80,
      render: (_, record) => (
        <div className="flex justify-center">
          <Switch
            size="small"
            checked={record.isActive}
            onChange={(checked) => {
              // Handle toggle active status
              mutate({
                endpoint: `/membership-plan/toggle-status/${record._id}`,
                method: 'PATCH',
                data: { isActive: checked },
              });
            }}
          />
        </div>
      ),
    },

    // Created Date
    {
      title: 'Created',
      key: 'created',
      width: 120,
      sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
      render: (_, record) => (
        <div className="text-center">
          <Text className="text-sm">
            {new Date(record.createdAt).toLocaleDateString('en-IN', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            })}
          </Text>
          <div className="text-xs text-gray-500">
            {new Date(record.createdAt).toLocaleDateString('en-IN', {
              weekday: 'short',
            })}
          </div>
        </div>
      ),
    },

    // Quick Actions
    {
      title: 'Quick Actions',
      key: 'quickActions',
      width: 120,
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="View">
            <Button
              icon={<EyeOutlined />}
              size="small"
              type="text"
              onClick={() => navigate(`/membership-plans/${record._id}`)}
            />
          </Tooltip>
          <Tooltip title="Edit">
            <Button
              icon={<EditOutlined />}
              size="small"
              type="text"
              onClick={() => {
                setSelectedPlan(record);
                toggleModal();
              }}
            />
          </Tooltip>
          <DeleteWithConfirmation
            title="membership plan"
            onConfirm={() => mutate({ endpoint: `/membership-plan/delete/${record._id}` })}
            size="small"
            disabled={record.isActive} // Prevent deletion of active plans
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
              <Menu.Item key="duplicate" icon={<CopyOutlined />}>
                Duplicate Plan
              </Menu.Item>
              <Menu.Item key="toggle-status" icon={record.isActive ? <CloseCircleOutlined /> : <CheckCircleOutlined />}>
                {record.isActive ? 'Deactivate' : 'Activate'}
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item key="view-members" icon={<TeamOutlined />}>
                View Members
              </Menu.Item>
              <Menu.Item key="analytics" icon={<BarChartOutlined />}>
                Analytics
              </Menu.Item>
              <Menu.Item key="revenue-report" icon={<DollarOutlined />}>
                Revenue Report
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item key="delete" danger disabled={record.isActive} icon={<CloseCircleOutlined />}>
                Delete Plan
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

  return {
    isOpen,
    toggleModal,
    columns,
    selectedPlan,
    setSelectedPlan,
  };
};

export default useMembershipPlanContainer;
