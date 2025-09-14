import useModalHandler from '@/hooks/useModal';
import { Button, Space, Typography, Tag, Tooltip, Dropdown, Menu, Progress, Switch } from 'antd';
import {
  EditOutlined,
  EyeOutlined,
  PercentageOutlined,
  DollarOutlined,
  CalendarOutlined,
  UserOutlined,
  ShopOutlined,
  CopyOutlined,
  MoreOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  BarChartOutlined,
  SendOutlined,
  TagOutlined,
  GiftOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import DeleteWithConfirmation from '@/components/DeleteWithConfirmation';
import { useState } from 'react';
import { useMutate } from '@/hooks/useMutate';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';

const { Text } = Typography;

const useCouponContainer = () => {
  const navigate = useNavigate();
  const [isOpen, toggleModal] = useModalHandler();
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const { mutate } = useMutate('DELETE', {
    invalidateKeys: 'coupons',
  });

  const getDiscountTypeColor = (type) => {
    const colors = {
      percentage: 'green',
      fixed: 'blue',
    };
    return colors[type] || 'default';
  };

  const getDiscountTypeIcon = (type) => {
    const icons = {
      percentage: <PercentageOutlined />,
      fixed: <DollarOutlined />,
    };
    return icons[type] || <TagOutlined />;
  };

  const getAppliesToColor = (appliesTo) => {
    const colors = {
      Product: 'blue',
      Service: 'purple',
    };
    return colors[appliesTo] || 'default';
  };

  const getStatusColor = (coupon) => {
    const now = new Date();
    const isExpired = new Date(coupon.expiryDate) < now;
    const isUsedUp = coupon.usedCount >= coupon.usageLimit;

    if (isExpired) return 'error';
    if (isUsedUp) return 'default';
    if (coupon.usedCount > 0) return 'processing';
    return 'success';
  };

  const getStatusText = (coupon) => {
    const now = new Date();
    const isExpired = new Date(coupon.expiryDate) < now;
    const isUsedUp = coupon.usedCount >= coupon.usageLimit;

    if (isExpired) return 'EXPIRED';
    if (isUsedUp) return 'USED UP';
    if (coupon.usedCount > 0) return 'ACTIVE';
    return 'UNUSED';
  };

  const getUsagePercentage = (usedCount, usageLimit) => {
    if (usageLimit === 0) return 0;
    return Math.round((usedCount / usageLimit) * 100);
  };

  const formatDiscount = (type, value, maxDiscount) => {
    if (type === 'percentage') {
      const percentText = `${value}% OFF`;
      return maxDiscount ? `${percentText} (Max ₹${maxDiscount})` : percentText;
    }
    return `₹${value} OFF`;
  };

  const formatDate = (date) => {
    return dayjs(date).format('MMM DD, YYYY');
  };

  const getDaysLeft = (expiryDate) => {
    const days = dayjs(expiryDate).diff(dayjs(), 'days');
    return days > 0 ? days : 0;
  };

  const columns = [
    // Coupon Info
    {
      title: 'Coupon Details',
      key: 'couponDetails',
      width: 280,
      fixed: 'left',
      render: (_, record) => (
        <div className="flex items-start gap-3">
          <div className="flex-1 min-w-0">
            <Text
              className="text-[#1976D2] font-medium cursor-pointer hover:underline block"
              onClick={() => navigate(`/coupons/${record._id}`)}
            >
              {record.code}
            </Text>
            <Text className="text-lg font-semibold text-green-600 block">
              {formatDiscount(record.discountType, record.discountValue, record.maxDiscount)}
            </Text>
            <div className="flex items-center gap-2 mt-1">
              <Tag color={getAppliesToColor(record.appliesTo)} size="small">
                {record.appliesTo}
              </Tag>
              {record.minPurchase > 0 && <Text className="text-xs text-gray-500">Min: ₹{record.minPurchase}</Text>}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Discount Type',
      key: 'discountType',
      width: 180,
      render: (_, record) => (
        <span>
          {getDiscountTypeIcon(record.discountType)}{' '}
          <Tag color={getDiscountTypeColor(record.discountType)} size="small" className="mt-1">
            {record.discountType.toUpperCase()}
          </Tag>
        </span>
      ),
    },

    // Status
    {
      title: 'Status',
      key: 'status',
      width: 120,
      render: (_, record) => {
        const statusColor = getStatusColor(record);
        const statusText = getStatusText(record);

        return (
          <Tag color={statusColor} size="small">
            {statusText}
          </Tag>
        );
      },
      filters: [
        { text: 'Active', value: 'ACTIVE' },
        { text: 'Unused', value: 'UNUSED' },
        { text: 'Expired', value: 'EXPIRED' },
        { text: 'Used Up', value: 'USED UP' },
      ],
      onFilter: (value, record) => {
        const statusText = getStatusText(record);
        return statusText === value;
      },
    },

    // Usage Statistics
    {
      title: 'Usage',
      key: 'usage',
      width: 150,
      render: (_, record) => {
        const percentage = getUsagePercentage(record.usedCount, record.usageLimit);
        const strokeColor = percentage >= 100 ? '#ff4d4f' : percentage >= 75 ? '#faad14' : '#52c41a';

        return (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Text className="text-sm font-medium">
                {record.usedCount}/{record.usageLimit}
              </Text>
              <Text className="text-xs text-gray-500">{percentage}%</Text>
            </div>
            <Progress percent={percentage} size="small" strokeColor={strokeColor} showInfo={false} />
          </div>
        );
      },
    },

    // Expiry Date
    {
      title: 'Expiry',
      key: 'expiry',
      width: 150,
      render: (_, record) => {
        const daysLeft = getDaysLeft(record.expiryDate);
        const isExpired = daysLeft === 0;
        const isExpiringSoon = daysLeft <= 7 && daysLeft > 0;

        return (
          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <CalendarOutlined
                className={isExpired ? 'text-red-500' : isExpiringSoon ? 'text-orange-500' : 'text-green-500'}
              />
              <Text className="text-sm">{formatDate(record.expiryDate)}</Text>
            </div>
            <Text
              className={`text-xs ${isExpired ? 'text-red-500' : isExpiringSoon ? 'text-orange-500' : 'text-gray-500'}`}
            >
              {isExpired ? 'Expired' : `${daysLeft} days left`}
            </Text>
          </div>
        );
      },
      sorter: (a, b) => new Date(a.expiryDate) - new Date(b.expiryDate),
    },

    // Target Audience
    {
      title: 'Target',
      key: 'target',
      width: 140,
      render: (_, record) => (
        <div className="space-y-1">
          {record.userSpecific?.length > 0 && (
            <div className="flex items-center gap-1">
              <UserOutlined className="text-blue-500 text-xs" />
              <Text className="text-xs">{record.userSpecific.length} users</Text>
            </div>
          )}
          {record.vendorSpecific?.length > 0 && (
            <div className="flex items-center gap-1">
              <ShopOutlined className="text-purple-500 text-xs" />
              <Text className="text-xs">{record.vendorSpecific.length} vendors</Text>
            </div>
          )}
          {record.applicableItems?.length > 0 && (
            <Text className="text-xs text-gray-500">
              {record.applicableItems.length} {record.appliesTo.toLowerCase()}(s)
            </Text>
          )}
          {!record.userSpecific?.length && !record.vendorSpecific?.length && (
            <Text className="text-xs text-green-600">Global</Text>
          )}
        </div>
      ),
    },

    // Performance Metrics
    {
      title: 'Performance',
      key: 'performance',
      width: 100,
      render: (_, record) => {
        const conversionRate = record.usageLimit > 0 ? ((record.usedCount / record.usageLimit) * 100).toFixed(1) : 0;
        const ratingColor =
          conversionRate >= 75 ? 'text-green-600' : conversionRate >= 50 ? 'text-orange-600' : 'text-red-600';

        return (
          <div className="text-center space-y-1">
            <BarChartOutlined className="text-blue-500 mb-1" />
            <Text className={`text-sm font-semibold block ${ratingColor}`}>{conversionRate}%</Text>
            <Text className="text-xs text-gray-500">Usage Rate</Text>
          </div>
        );
      },
    },

    // Quick Actions
    {
      title: 'Actions',
      key: 'actions',
      width: 140,
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="View Details">
            <Button
              icon={<EyeOutlined />}
              size="small"
              type="text"
              onClick={() => navigate(`/coupons/${record._id}`)}
            />
          </Tooltip>
          <Tooltip title="Edit Coupon">
            <Button
              icon={<EditOutlined />}
              size="small"
              type="text"
              onClick={() => {
                setSelectedCoupon(record);
                toggleModal();
              }}
            />
          </Tooltip>
          <Tooltip title="Analytics">
            <Button
              icon={<BarChartOutlined />}
              size="small"
              type="text"
              onClick={() => navigate(`/coupons/${record._id}/analytics`)}
            />
          </Tooltip>
          <DeleteWithConfirmation
            title="coupon"
            onConfirm={() => mutate({ endpoint: `/coupon/delete/${record._id}` })}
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
                icon={getStatusText(record) === 'ACTIVE' ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
                onClick={() => handleToggleStatus(record)}
                disabled={getStatusText(record) === 'EXPIRED' || getStatusText(record) === 'USED UP'}
              >
                {getStatusText(record) === 'ACTIVE' ? 'Deactivate' : 'Activate'}
              </Menu.Item>
              <Menu.Item key="extend" icon={<ClockCircleOutlined />} onClick={() => handleExtendExpiry(record)}>
                Extend Expiry
              </Menu.Item>
              <Menu.Item key="increase-limit" icon={<GiftOutlined />} onClick={() => handleIncreaseLimit(record)}>
                Increase Usage Limit
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item key="preview" icon={<EyeOutlined />} onClick={() => handlePreview(record)}>
                Preview
              </Menu.Item>
              <Menu.Item
                key="analytics"
                icon={<BarChartOutlined />}
                onClick={() => navigate(`/coupons/${record._id}/analytics`)}
              >
                Detailed Analytics
              </Menu.Item>
              <Menu.Item key="test" icon={<CheckCircleOutlined />} onClick={() => handleTestCoupon(record)}>
                Test Coupon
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
  const handleDuplicate = (coupon) => {
    console.log('Duplicating coupon:', coupon._id);
    // Implementation for duplicating coupon
  };

  const handleToggleStatus = (coupon) => {
    console.log('Toggling status for coupon:', coupon._id);
    // Implementation for toggling coupon status
  };

  const handleExtendExpiry = (coupon) => {
    console.log('Extending expiry for coupon:', coupon._id);
    // Implementation for extending coupon expiry
  };

  const handleIncreaseLimit = (coupon) => {
    console.log('Increasing usage limit for coupon:', coupon._id);
    // Implementation for increasing usage limit
  };

  const handlePreview = (coupon) => {
    console.log('Previewing coupon:', coupon._id);
    // Implementation for previewing coupon
  };

  const handleTestCoupon = (coupon) => {
    console.log('Testing coupon:', coupon._id);
    // Implementation for testing coupon
  };

  const handleExport = (coupon) => {
    console.log('Exporting data for coupon:', coupon._id);
    // Implementation for exporting coupon data
  };

  // Additional helper functions
  const getCouponEffectiveness = (record) => {
    const usageRate = (record.usedCount / record.usageLimit) * 100;
    const daysLeft = getDaysLeft(record.expiryDate);

    if (usageRate >= 80 && daysLeft > 0) return { status: 'high-performing', color: 'green' };
    if (usageRate >= 50 && daysLeft > 7) return { status: 'performing', color: 'orange' };
    return { status: 'low-performing', color: 'red' };
  };

  const getExpiryWarning = (expiryDate) => {
    const daysLeft = getDaysLeft(expiryDate);
    if (daysLeft <= 3 && daysLeft > 0) return 'critical';
    if (daysLeft <= 7 && daysLeft > 0) return 'warning';
    if (daysLeft <= 0) return 'expired';
    return null;
  };

  const sortedColumns = columns.map((col) => {
    if (col.key === 'usage' || col.key === 'performance') {
      return {
        ...col,
        sorter: (a, b) => {
          if (col.key === 'usage') {
            const percentageA = getUsagePercentage(a.usedCount, a.usageLimit);
            const percentageB = getUsagePercentage(b.usedCount, b.usageLimit);
            return percentageA - percentageB;
          }
          if (col.key === 'performance') {
            const rateA = a.usageLimit > 0 ? (a.usedCount / a.usageLimit) * 100 : 0;
            const rateB = b.usageLimit > 0 ? (b.usedCount / b.usageLimit) * 100 : 0;
            return rateA - rateB;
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
    selectedCoupon,
    setSelectedCoupon,
    // Helper functions
    getDiscountTypeColor,
    getDiscountTypeIcon,
    getAppliesToColor,
    getStatusColor,
    getStatusText,
    getUsagePercentage,
    formatDiscount,
    formatDate,
    getDaysLeft,
    getCouponEffectiveness,
    getExpiryWarning,
    // Action handlers
    handleDuplicate,
    handleToggleStatus,
    handleExtendExpiry,
    handleIncreaseLimit,
    handlePreview,
    handleTestCoupon,
    handleExport,
  };
};

export default useCouponContainer;
