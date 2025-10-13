import useModalHandler from '@/hooks/useModal';
import { Button, Space, Typography, Avatar, Tag, Tooltip, Dropdown, Menu, Switch } from 'antd';

import {
  EditOutlined,
  EyeOutlined,
  UserOutlined,
  ShopOutlined,
  CalendarOutlined,
  CreditCardOutlined,
  MoreOutlined,
  ReloadOutlined,
  StopOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons';
import DeleteWithConfirmation from '@/components/DeleteWithConfirmation';
import { useState } from 'react';
import { useMutate } from '@/hooks/useMutate';
import { ArrowRight } from 'lucide-react';

const { Text } = Typography;

const useMembershipContainer = () => {
  const [isOpen, toggleModal] = useModalHandler();
  const [selectedMembership, setSelectedMembership] = useState(null);
  const { mutate } = useMutate('DELETE', {
    invalidateKeys: 'memberships',
  });

  const getStatusColor = (status) => {
    const colors = {
      ACTIVE: 'green',
      EXPIRED: 'red',
      CANCELLED: 'default',
      PENDING: 'orange',
    };
    return colors[status] || 'default';
  };

  const getStatusIcon = (status) => {
    const icons = {
      ACTIVE: <CheckCircleOutlined />,
      EXPIRED: <ExclamationCircleOutlined />,
      CANCELLED: <StopOutlined />,
      PENDING: <ClockCircleOutlined />,
    };
    return icons[status] || <ClockCircleOutlined />;
  };

  const getPaymentMethodColor = (method) => {
    const colors = {
      CARD: 'blue',
      WALLET: 'purple',
      UPI: 'green',
      CASH: 'orange',
      FREE: 'default',
    };
    return colors[method] || 'default';
  };

  const getMemberTypeIcon = (memberType) => {
    return memberType === 'Vendor' ? <ShopOutlined /> : <UserOutlined />;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const getDaysRemaining = (endDate) => {
    const today = new Date();
    const end = new Date(endDate);
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const columns = [
    // Member Info
    {
      title: 'Member',
      key: 'member',
      width: 200,
      fixed: 'left',
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <Text
            className="text-[#1976D2] font-medium cursor-pointer hover:underline block truncate"
            onClick={() => navigate(`/memberships/${record._id}`)}
          >
            {record.memberId?.name || record.memberId?.businessName || 'N/A'}
          </Text>
          <Tag color={record.memberType === 'Vendor' ? 'blue' : 'green'} size="small">
            {record.memberType === 'Vendor' ? 'V' : 'U'}
          </Tag>
        </div>
      ),
    },

    // Membership Plan
    {
      title: 'Plan',
      key: 'plan',
      width: 180,
      render: (_, record) => (
        <div>
          <Text className="font-medium block">{record.planId?.name || 'N/A'}</Text>
          <Text className="text-xs text-gray-500">{record.planId?.description}</Text>
        </div>
      ),
    },

    // Price
    {
      title: 'Price',
      key: 'price',
      width: 140,
      render: (_, record) => (
        <div className="flex items-center gap-2">
          <Text>₹ {record.planId?.price || 0}</Text>
          <div className="text-xs text-gray-500">{record.planId?.durationInDays} days</div>
        </div>
      ),
    },

    // Duration
    {
      title: 'Duration',
      key: 'duration',
      width: 250,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-sm">
            <CalendarOutlined className="text-gray-500" />
            <div className="flex items-center gap-1 text-sm">
              <Text>{formatDate(record.startDate)}</Text>
              <ArrowRight size={15} />
              <Text>{formatDate(record.endDate)}</Text>
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm"></div>
        </div>
      ),
    },

    // Days Remaining
    {
      title: 'Remaining',
      key: 'remaining',
      width: 100,
      render: (_, record) => {
        const daysLeft = getDaysRemaining(record.endDate);
        const isExpired = daysLeft === 0 && record.status !== 'EXPIRED';
        return (
          <div className="flex items-center gap-2">
            <Text
              className={`font-semibold ${
                daysLeft <= 7 ? 'text-red-600' : daysLeft <= 30 ? 'text-orange-600' : 'text-green-600'
              }`}
            >
              {daysLeft}
            </Text>
            <div className="text-xs text-gray-500">days</div>
            {isExpired && (
              <Tag color="red" size="small">
                Expired
              </Tag>
            )}
          </div>
        );
      },
    },

    {
      title: 'Membership Usage',
      key: 'usage',
      width: 150,
      render: (_, record) => `₹ ${record.membershipUsage || 0}`,
    },

    // Status
    {
      title: 'Status',
      key: 'status',
      width: 100,
      render: (_, record) => (
        <div className="flex items-center gap-2">
          <Tag color={getStatusColor(record.status)} size="small">
            {record.status}
          </Tag>
        </div>
      ),
    },

    // Payment Details
    {
      title: 'Payment',
      key: 'payment',
      width: 120,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1">
            {record.paymentDetails?.amountPaid > 0 && (
              <Text className="text-sm  text-green-600">₹{record.paymentDetails.amountPaid}</Text>
            )}
            <Tag color={getPaymentMethodColor(record.paymentDetails?.paymentMethod)} size="small" className="uppercase">
              {record.paymentDetails?.paymentMethod || 'FREE'}
            </Tag>
          </div>
        </div>
      ),
    },

    // Transaction ID
    {
      title: 'Transaction',
      key: 'transaction',
      width: 120,
      render: (_, record) => (
        <div>
          {record.paymentDetails?.transactionId ? (
            <Tooltip title={record.paymentDetails.transactionId}>
              <Text className="text-xs text-blue-600 cursor-pointer">
                {record.paymentDetails.transactionId.substring(0, 8)}...
              </Text>
            </Tooltip>
          ) : (
            <Text className="text-xs text-gray-500">-</Text>
          )}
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
              onClick={() => navigate(`/memberships/${record._id}`)}
            />
          </Tooltip>
          <Tooltip title="Edit">
            <Button
              icon={<EditOutlined />}
              size="small"
              type="text"
              onClick={() => {
                setSelectedMembership(record);
                toggleModal();
              }}
            />
          </Tooltip>
          <DeleteWithConfirmation
            title="membership"
            onConfirm={() => mutate({ endpoint: `/membership/delete/${record._id}` })}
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
              <Menu.Item key="renew" icon={<ReloadOutlined />}>
                Renew
              </Menu.Item>
              <Menu.Item key="extend" icon={<CalendarOutlined />}>
                Extend
              </Menu.Item>
              <Menu.Item
                key="toggleAutoRenew"
                icon={<ReloadOutlined />}
                disabled={record.status === 'EXPIRED' || record.status === 'CANCELLED'}
              >
                {record.autoRenew ? 'Disable' : 'Enable'} Auto Renew
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item key="activate" icon={<CheckCircleOutlined />} disabled={record.status === 'ACTIVE'}>
                Activate
              </Menu.Item>
              <Menu.Item
                key="cancel"
                icon={<StopOutlined />}
                disabled={record.status === 'CANCELLED' || record.status === 'EXPIRED'}
              >
                Cancel
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item key="viewPayments" icon={<CreditCardOutlined />}>
                Payment History
              </Menu.Item>
              <Menu.Item key="downloadInvoice" icon={<EyeOutlined />}>
                Download Invoice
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
    selectedMembership,
    setSelectedMembership,
  };
};

export default useMembershipContainer;
