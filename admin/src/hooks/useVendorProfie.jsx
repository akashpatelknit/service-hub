import dayjs from 'dayjs';

import { useState, useCallback } from 'react';
import {
  Card,
  Table,
  Space,
  Button,
  Input,
  Select,
  DatePicker,
  Tag,
  Tooltip,
  Badge,
  Dropdown,
  Modal,
  Typography,
  InputNumber,
  Switch,
  Drawer,
  Form,
  Progress,
  Avatar,
} from 'antd';
import {
  SearchOutlined,
  FilterOutlined,
  ExportOutlined,
  ReloadOutlined,
  EyeOutlined,
  DownloadOutlined,
  UserOutlined,
  CheckCircleOutlined,
  StopOutlined,
  ArrowDownOutlined,
  ArrowUpOutlined,
  LockOutlined,
  UnlockOutlined,
} from '@ant-design/icons';
import { capitalize } from 'lodash';

const { Text, Title } = Typography;

const useVendorProfile = (refetch) => {
  const getStatusColor = (status) => {
    const colors = {
      success: 'success',
      pending: 'warning',
      failed: 'error',
      cancelled: 'default',
      refunded: 'purple',
      expired: 'volcano',
      processing: 'blue',
    };
    return colors[status] || 'default';
  };
  const serviceColumns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      width: 250,
      render: (text, record) => (
        <span>
          {text}{' '}
          {record.isFeatured && (
            <Tag color="gold" style={{ marginLeft: 4 }}>
              Featured
            </Tag>
          )}
        </span>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 150,
      render: (status) => {
        const color = status === 'approved' ? 'green' : status === 'pending' ? 'orange' : 'red';
        return <Tag color={color}>{status.toUpperCase()}</Tag>;
      },
    },
    {
      title: 'Availability',
      key: 'availability',
      width: 150,
      render: (_, record) => {
        const availableDays = Object.entries(record.availability?.workingHours || {})
          .filter(([_, v]) => v.isAvailable)
          .map(([day]) => day.charAt(0).toUpperCase() + day.slice(1))
          .join(', ');

        return (
          <Tooltip title={availableDays || 'No working days set'}>
            <Tag color={record.availability?.isAvailable ? 'green' : 'red'}>
              {record.availability?.isAvailable ? 'Available' : 'Not Available'}
            </Tag>
          </Tooltip>
        );
      },
    },
    {
      title: 'Bookings',
      key: 'bookingStats',
      width: 150,
      render: (_, record) => (
        <>
          <div>Total: {record.bookingStats.totalBookings}</div>
          <div>Completed: {record.bookingStats.completedBookings}</div>
          <div>Cancelled: {record.bookingStats.cancelledBookings}</div>
        </>
      ),
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 150,
      render: (date) => dayjs(date).format('DD MMM YYYY, HH:mm'),
    },
  ];

  const transactionColumns = [
    {
      title: 'Transaction ID',
      dataIndex: ['references', 'referenceId'],
      key: 'referenceId',
      width: 180,
      fixed: 'left',
      render: (referenceId) => (
        <Text copyable={{ text: referenceId }} style={{ fontSize: '12px', fontFamily: 'monospace' }}>
          {referenceId?.substring(0, 16)}...
        </Text>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      width: 150,
      sorter: true,
      render: (amount, record) => {
        const config = {
          credit: { color: 'green', icon: <ArrowDownOutlined />, label: 'Credit' },
          debit: { color: 'red', icon: <ArrowUpOutlined />, label: 'Debit' },
          freeze: { color: 'orange', icon: <LockOutlined />, label: 'Freeze' },
          unfreeze: { color: 'blue', icon: <UnlockOutlined />, label: 'Unfreeze' },
        };
        return (
          <div className="flex items-center gap-2">
            <Text
              strong
              style={{ color: record.transactionType === 'credit' ? '#52c41a' : '#ff4d4f' }}
              className="whitespace-nowrap"
            >
              {record.formattedAmount}
            </Text>
            <Tag color={config[record.transactionType]?.color} icon={config[record.transactionType]?.icon}>
              {config[record.transactionType]?.label}
            </Tag>
          </div>
        );
      },
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status, record) => (
        <Space direction="vertical" size={2}>
          <Tag color={getStatusColor(record?.status)}>{capitalize(status)}</Tag>
        </Space>
      ),
    },
    {
      title: 'Payment Method',
      dataIndex: 'paymentMethodDetails',
      key: 'paymentMethod',
      width: 140,
      render: (_, record) => (
        <div>
          <div>{capitalize(record?.paymentMethod?.replace('_', ' '))}</div>
        </div>
      ),
    },
    {
      title: 'Purpose',
      dataIndex: 'transactionFor',
      key: 'transactionFor',
      width: 150,
      render: (purpose, record) => (
        <div>
          <Tag color={record.isKYCTransaction ? 'blue' : 'default'}>{capitalize(purpose?.replace('_', ' '))}</Tag>
          {record.isKYCTransaction && record.kycStatus && (
            <div style={{ marginTop: 4 }}>
              {record.kycStatus.isExpired ? (
                <Text type="danger" style={{ fontSize: '11px' }}>
                  Expired
                </Text>
              ) : record.kycStatus.isSubmitted ? (
                <Text type="success" style={{ fontSize: '11px' }}>
                  KYC Submitted
                </Text>
              ) : (
                <Text type="warning" style={{ fontSize: '11px' }}>
                  {record.kycStatus.remainingDays}d left
                </Text>
              )}
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Date & Time',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 160,
      sorter: true,
      render: (date, record) => (
        <div>
          <div>{record.formattedDate}</div>
          <Text type="secondary" style={{ fontSize: '11px' }}>
            {record.formattedTime} • {record.transactionAge}d ago
          </Text>
        </div>
      ),
    },
  ];

  const bookingsColumns = [
    {
      title: 'User',
      dataIndex: 'user',
      key: 'user',
      render: (user) => (
        <>
          <span className="whitespace-nowrap capitalize">
            {user?.firstName && <span>{user?.firstName} </span>}
            {user?.middleName != undefined && <span>{user?.middleName} </span>}
            {user?.lastName && <span>{user?.lastName}</span>}
          </span>
          <br />
          {user?.phoneNumber && <span>{user?.phoneNumber}</span>}
        </>
      ),
    },
    {
      title: 'Vendor',
      dataIndex: 'vendor',
      key: 'vendor',
      render: (user) => (
        <>
          {!user ? (
            'Not Assigned'
          ) : (
            <>
              <span className="whitespace-nowrap capitalize">
                {user?.firstName && <span>{user?.firstName} </span>}
                {user?.middleName != undefined && <span>{user?.middleName} </span>}
                {user?.lastName && <span>{user?.lastName}</span>}
              </span>
              <br />
              {user?.phoneNumber && <span>{user?.phoneNumber}</span>}
            </>
          )}
        </>
      ),
    },
    {
      title: 'Service',
      dataIndex: ['service', 'name'],
      key: 'service',
      render: (price, record) => `${record?.service?.title}`,
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'Time Slot',
      dataIndex: 'timeSlot',
      key: 'timeSlot',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price, record) => `${record?.pricing?.totalAmount.toFixed(2)}`,
      sorter: (a, b) => a.price - b.price,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const colorMap = {
          pending: 'orange',
          confirmed: 'blue',
          completed: 'green',
          canceled: 'red',
        };
        return <Tag color={colorMap[status]}>{capitalize(status)}</Tag>;
      },
    },
    {
      title: 'Payment',
      dataIndex: 'paymentStatus',
      key: 'paymentStatus',
      render: (paymentStatus) => {
        const colorMap = {
          unpaid: 'red',
          paid: 'green',
          refunded: 'blue',
          failed: 'volcano',
          pending: 'orange',
        };
        return <Tag color={colorMap[paymentStatus]}>{capitalize(paymentStatus)}</Tag>;
      },
    },
  ];

  return { serviceColumns, transactionColumns, bookingsColumns };
};

export default useVendorProfile;
