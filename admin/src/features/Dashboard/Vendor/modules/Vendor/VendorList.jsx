import { useMemo, useState } from 'react';
import {
  Button,
  Card,
  Input,
  Tag,
  Typography,
  Select,
  Row,
  Col,
  Statistic,
  Badge,
  Avatar,
  Space,
  Dropdown,
  Menu,
  Tooltip,
  Progress,
} from 'antd';
import {
  SearchOutlined,
  UserOutlined,
  TeamOutlined,
  EyeOutlined,
  CheckCircleOutlined,
  PhoneOutlined,
  MailOutlined,
  CalendarOutlined,
  DollarOutlined,
  SafetyOutlined,
  WifiOutlined,
  MoreOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

import Address from '@/components/common/Address';
import DataTable from '@/components/table/DataTable';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';
import VendorStats from '@/components/stats/VendorStats';
import VendorFilters from '@/components/filters/VendorFilters';
import PageHeader from '@/components/common/PageHeader';

dayjs.extend(relativeTime);
const { Text } = Typography;

const VendorList = () => {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState([dayjs().subtract(100, 'day').startOf('day'), dayjs().endOf('day')]);

  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    sortBy: 'createdAt',
    sortOrder: 'desc',
    dateFrom: dayjs().subtract(100, 'day').startOf('day').toISOString(),
    dateTo: dayjs().endOf('day').toISOString(),
    search: '',
    status: '',
    verification: '',
    kycStatus: 'approved',
  });

  const {
    data,
    isLoading: loading,
    refetch,
  } = useDataFetch(ENDPOINTS.VENDORS.ALL_VENDORS, {
    params: filters,
  });

  const vendors = data?.vendors || [];

  // Calculate statistics
  const stats = {
    total: data?.statistics?.total,
    active: data?.statistics?.active,
    blocked: data?.statistics?.blocked,
    verified: vendors.filter((vendor) => vendor.isVerified).length,
    kycVerified: data?.statistics?.kycVerified,
    online: vendors.filter((vendor) => vendor.isOnline).length,
    available: vendors.filter((vendor) => vendor.isAvailable).length,
  };

  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
    }));
  };

  const handleDateRangeChange = (dates) => {
    setDateRange(dates);
    setFilters((prev) => ({
      ...prev,
      dateFrom: dates && dates[0] ? dates[0].toISOString() : '',
      dateTo: dates && dates[1] ? dates[1].toISOString() : '',
      page: 1,
    }));
  };

  const handlePaginationChange = ({ page, limit }) => {
    setFilters((prev) => ({
      ...prev,
      page,
      limit,
    }));
  };

  const getVerificationStatus = (vendor) => {
    if (vendor.isVerified && vendor.isKYCVerified) {
      return { status: 'success', text: 'Fully Verified', color: 'green' };
    } else if (vendor.isVerified || vendor.isKYCVerified) {
      return { status: 'warning', text: 'Partially Verified', color: 'orange' };
    } else {
      return { status: 'error', text: 'Not Verified', color: 'red' };
    }
  };

  const getKYCStatusColor = (status) => {
    const colors = {
      incomplete: 'default',
      pending: 'orange',
      approved: 'green',
      rejected: 'red',
    };
    return colors[status] || 'default';
  };

  const getVerificationProgress = (vendor) => {
    let completed = 0;
    const total = 5;

    if (vendor.isEmailVerified) completed++;
    if (vendor.isMobileVerified) completed++;
    if (vendor.isKYCVerified) completed++;
    if (vendor.isKYCPaymentVerified) completed++;
    if (vendor.documentType && vendor.documentImage) completed++;

    return Math.round((completed / total) * 100);
  };

  const vendorColumns = [
    {
      title: 'Vendor Information',
      key: 'vendor',
      width: 300,
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar
              size={48}
              className="border-2 border-gray-200"
              icon={<UserOutlined />}
              src={record?.selfieImage || record?.avatar}
            >
              {record?.firstName?.[0]}
              {record?.lastName?.[0]}
            </Avatar>
            {record?.isVerified && (
              <CheckCircleOutlined
                className="absolute -bottom-1 -right-1 text-green-600 bg-white rounded-full"
                style={{ fontSize: '16px' }}
              />
            )}
            {record?.isOnline && <Badge status="success" className="absolute -top-1 -right-1" title="Online" />}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Text
                className="text-[#1976D2] font-semibold cursor-pointer hover:underline truncate"
                onClick={() => navigate(`/vendor/${record._id}`)}
              >
                {record.firstName} {record.middleName && record.middleName + ' '}
                {record.lastName}
              </Text>
              {record.roles?.includes('admin') && (
                <Tag color="purple" size="small">
                  ADMIN
                </Tag>
              )}
            </div>
            <Text className="text-gray-600 text-sm block truncate">{record.email}</Text>
            <div className="flex items-center gap-2 mt-1">
              <PhoneOutlined className="text-gray-500" size={12} />
              <Text className="text-xs text-gray-500">{record.phoneNumber}</Text>
            </div>
            <div className="flex flex-col gap-1">
              {record.services.map((s) => (
                <Tag>{s}</Tag>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Verification Status',
      key: 'verification',
      width: 200,
      render: (_, record) => {
        const verification = getVerificationStatus(record);
        const progress = getVerificationProgress(record);

        return (
          <div className="space-y-2">
            {/* <div className="flex items-center gap-2">
              <Badge status={verification.status} />
              <Text className="text-sm font-medium">{verification.text}</Text>
            </div> */}

            {/* <Progress
              percent={progress}
              size="small"
              strokeColor={progress === 100 ? '#52c41a' : '#1890ff'}
              format={() => `${progress}%`}
            /> */}

            <div className="flex flex-wrap gap-1">
              {record.isEmailVerified && (
                <Tooltip title="Email Verified">
                  <MailOutlined className="text-green-600" size={12} />
                </Tooltip>
              )}
              {record.isMobileVerified && (
                <Tooltip title="Mobile Verified">
                  <PhoneOutlined className="text-green-600" size={12} />
                </Tooltip>
              )}
              {record.isKYCVerified && (
                <Tooltip title="KYC Verified">
                  <SafetyOutlined className="text-green-600" size={12} />
                </Tooltip>
              )}
              {record.isKYCPaymentVerified && (
                <Tooltip title="Payment Verified">
                  <DollarOutlined className="text-green-600" size={12} />
                </Tooltip>
              )}
            </div>
          </div>
        );
      },
    },
    {
      title: 'KYC & Documents',
      key: 'kyc',
      width: 180,
      render: (_, record) => (
        <div className="space-y-2">
          <Tag color={getKYCStatusColor(record.kycStatus)} className="mb-1">
            {record.kycStatus?.toUpperCase()}
          </Tag>

          {record.documentType && (
            <Tag color="blue" size="small" className="mb-1">
              {record.documentType.toUpperCase()}
            </Tag>
          )}

          {record.kycAmount > 0 && (
            <div className="flex items-center gap-1">
              <DollarOutlined className="text-green-600" size={12} />
              <Text className="text-xs">₹{record.kycAmount}</Text>
            </div>
          )}

          {record.referralCode && (
            <div className="flex items-center gap-1">
              <Text className="text-xs text-purple-600 font-mono">{record.referralCode}</Text>
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Status & Availability',
      key: 'status',
      width: 160,
      render: (_, record) => (
        <div className="space-y-2">
          <div className="flex items-center">
            <Tag color={record.isBlocked ? 'red' : 'green'}>{record.isBlocked ? 'BLOCKED' : 'ACTIVE'}</Tag>
            <Tag color={record.isAvailable ? 'green' : 'orange'} size="small">
              {record.isAvailable ? 'Available' : 'Unavailable'}
            </Tag>
          </div>

          <div className="flex items-center gap-1">
            <WifiOutlined className={record.isOnline ? 'text-green-600' : 'text-gray-400'} size={12} />
            <Text className="text-xs">{record.isOnline ? 'Online' : 'Offline'}</Text>
          </div>
        </div>
      ),
    },
    {
      title: 'Address',
      key: 'address',
      width: 180,
      render: (_, record) => (
        <div className="space-y-2">
          <Address address={record?.address} />
        </div>
      ),
    },
    {
      title: 'Wallet',
      key: 'wallet',
      width: 180,
      render: (_, { wallet }) => (
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Balance:</span>
            <span className="font-semibold">
              {wallet?.currency} {wallet?.balance?.toLocaleString()}
            </span>
          </div>

          {wallet?.pendingBalance > 0 && (
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Pending :</span>
              <span className="text-orange-600">
                {wallet?.currency} {wallet?.pendingBalance?.toLocaleString()}
              </span>
            </div>
          )}

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Status:</span>
            <span
              className={`text-xs px-2 py-1 rounded ${
                wallet?.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}
            >
              {wallet?.status}
            </span>
          </div>
        </div>
      ),
    },
    {
      title: 'Registration',
      key: 'registration',
      width: 140,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <CalendarOutlined className="text-gray-500" size={12} />
            <Text className="text-sm">{dayjs(record.createdAt).format('DD MMM YYYY')}</Text>
          </div>
          {record.dob && (
            <Text className="text-xs text-gray-600 block">DOB: {dayjs(record.dob).format('DD/MM/YYYY')}</Text>
          )}
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 90,
      fixed: 'right',
      render: (_, record) => (
        <Space direction="vertical" size="small" className="w-full">
          <Space size="small">
            <Tooltip title="View Profile">
              <Button size="small" icon={<EyeOutlined />} onClick={() => navigate(`/vendor/${record._id}`)} />
            </Tooltip>
            <Dropdown
              overlay={
                <Menu>
                  <Menu.Item key="profile" onClick={() => navigate(`/vendor/${record?._id}`)}>
                    View Full Profile
                  </Menu.Item>
                  {/* <Menu.Item key="services">Manage Services</Menu.Item> */}
                  <Menu.Item key="kyc" onClick={() => navigate(`/kyc/${record?.kyc}`)}>
                    KYC Details
                  </Menu.Item>
                  <Menu.Item
                    key="wallet"
                    disabled={!record?.wallet?._id}
                    onClick={() => navigate(`/wallets/${record?.wallet?._id}`)}
                  >
                    Wallet & Payments
                  </Menu.Item>
                  <Menu.Divider />
                  {record.isBlocked ? (
                    <Menu.Item key="unblock" className="text-green-600">
                      Unblock Vendor
                    </Menu.Item>
                  ) : (
                    <Menu.Item key="block" className="text-red-600">
                      Block Vendor
                    </Menu.Item>
                  )}
                </Menu>
              }
              trigger={['click']}
            >
              <Button size="small" type="text" icon={<MoreOutlined />} />
            </Dropdown>
          </Space>
        </Space>
      ),
    },
  ];

  return (
    <div className="w-full space-y-4 min-h-screen">
      {/* Header Section */}
      <PageHeader
        title=" Vendor Management"
        subtitle="Manage service providers, verification status, and platform access"
        actions={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={refetch} loading={loading}>
              Refresh
            </Button>
          </Space>
        }
      />

      <VendorStats stats={stats} />

      <VendorFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        dateRange={dateRange}
        onDateRangeChange={handleDateRangeChange}
      />

      <DataTable
        columns={vendorColumns}
        tableData={vendors}
        loading={loading}
        pagination={data?.pagination}
        onPaginationChange={handlePaginationChange}
      />
    </div>
  );
};

export default VendorList;
