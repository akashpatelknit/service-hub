import { useEffect, useMemo, useState } from 'react';
import {
  Table,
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
  PlusOutlined,
  SearchOutlined,
  UserOutlined,
  TeamOutlined,
  FilterOutlined,
  ExportOutlined,
  EyeOutlined,
  EditOutlined,
  CheckCircleOutlined,
  PhoneOutlined,
  MailOutlined,
  CalendarOutlined,
  DollarOutlined,
  SafetyOutlined,
  EnvironmentOutlined,
  WifiOutlined,
  MoreOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

import DateRange from '../../../../../components/DateRange';
import { useVendorStore } from '../../store';
import { fetchVendors } from '../../apis';
import { useAllVendors } from '../../../../../hooks/queries/useVendorQueries';
import { isArray } from 'lodash';
import { useUpdateVendorInformation } from '../../../../../hooks/mutations/useVendorMutations';

dayjs.extend(relativeTime);
const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

const VendorList = () => {
  const navigate = useNavigate();
  const { setVendors, setLoading, setVendorProfile } = useVendorStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [verificationFilter, setVerificationFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [dateRange, setDateRange] = useState([dayjs().subtract(100, 'day').startOf('day'), dayjs().endOf('day')]);

  const { data, isLoading: loading } = useAllVendors();
  const {} = useUpdateVendorInformation();

  const vendors = isArray(data) ? data : [];

  const filteredData = useMemo(() => {
    let filtered = vendors;

    // Search filter
    if (search.length > 0) {
      filtered = filtered.filter((item) => {
        return (
          item.firstName.toLowerCase().includes(search.toLowerCase()) ||
          item.lastName.toLowerCase().includes(search.toLowerCase()) ||
          item.email.toLowerCase().includes(search.toLowerCase()) ||
          item.phoneNumber.toLowerCase().includes(search.toLowerCase()) ||
          item.referralCode?.toLowerCase().includes(search.toLowerCase())
        );
      });
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((item) => {
        if (statusFilter === 'blocked') return item.isBlocked;
        if (statusFilter === 'active') return !item.isBlocked;
        if (statusFilter === 'available') return item.isAvailable;
        if (statusFilter === 'unavailable') return !item.isAvailable;
        return true;
      });
    }

    // Verification filter
    if (verificationFilter !== 'all') {
      filtered = filtered.filter((item) => {
        if (verificationFilter === 'verified') return item.isVerified;
        if (verificationFilter === 'kyc_verified') return item.isKYCVerified;
        if (verificationFilter === 'email_verified') return item.isEmailVerified;
        if (verificationFilter === 'mobile_verified') return item.isMobileVerified;
        if (verificationFilter === 'pending') return !item.isVerified;
        return true;
      });
    }

    // Availability filter
    if (availabilityFilter !== 'all') {
      filtered = filtered.filter((item) => {
        if (availabilityFilter === 'online') return item.isOnline;
        if (availabilityFilter === 'offline') return !item.isOnline;
        return true;
      });
    }

    return filtered;
  }, [search, vendors, statusFilter, verificationFilter, availabilityFilter]);

  // Calculate statistics
  const stats = {
    total: vendors.length,
    active: vendors.filter((vendor) => !vendor.isBlocked).length,
    blocked: vendors.filter((vendor) => vendor.isBlocked).length,
    verified: vendors.filter((vendor) => vendor.isVerified).length,
    kycVerified: vendors.filter((vendor) => vendor.isKYCVerified).length,
    online: vendors.filter((vendor) => vendor.isOnline).length,
    available: vendors.filter((vendor) => vendor.isAvailable).length,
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
            <Avatar size={48} src={record.avatar} className="border-2 border-gray-200" icon={<UserOutlined />}>
              {record.firstName?.[0]}
              {record.lastName?.[0]}
            </Avatar>
            {record.isVerified && (
              <CheckCircleOutlined
                className="absolute -bottom-1 -right-1 text-green-600 bg-white rounded-full"
                style={{ fontSize: '16px' }}
              />
            )}
            {record.isOnline && <Badge status="success" className="absolute -top-1 -right-1" title="Online" />}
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
            <div className="flex items-center gap-2">
              <Badge status={verification.status} />
              <Text className="text-sm font-medium">{verification.text}</Text>
            </div>

            <Progress
              percent={progress}
              size="small"
              strokeColor={progress === 100 ? '#52c41a' : '#1890ff'}
              format={() => `${progress}%`}
            />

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
          <div className="flex items-center gap-2">
            <Tag color={record.isBlocked ? 'red' : 'green'} className="mb-1">
              {record.isBlocked ? 'BLOCKED' : 'ACTIVE'}
            </Tag>
          </div>

          <div className="flex items-center gap-2">
            <Tag color={record.isAvailable ? 'green' : 'orange'} size="small">
              {record.isAvailable ? 'Available' : 'Unavailable'}
            </Tag>
          </div>

          <div className="flex items-center gap-1">
            <WifiOutlined className={record.isOnline ? 'text-green-600' : 'text-gray-400'} size={12} />
            <Text className="text-xs">{record.isOnline ? 'Online' : 'Offline'}</Text>
          </div>

          {record.lastSeen && (
            <Text className="text-xs text-gray-500 block">Last: {dayjs(record.lastSeen).format('DD MMM, HH:mm')}</Text>
          )}
        </div>
      ),
    },
    {
      title: 'Services & Location',
      key: 'services',
      width: 180,
      render: (_, record) => (
        <div className="space-y-2">
          {record.serviceCategories && record.serviceCategories.length > 0 && (
            <div>
              <Text className="text-xs font-medium text-gray-700 block mb-1">
                Categories: {record.serviceCategories.length}
              </Text>
            </div>
          )}

          {record.services && record.services.length > 0 && (
            <div>
              <Text className="text-xs font-medium text-gray-700 block mb-1">Services: {record.services.length}</Text>
            </div>
          )}

          {record.currentCoordinates && record.currentCoordinates.coordinates && (
            <div className="flex items-center gap-1">
              <EnvironmentOutlined className="text-blue-600" size={12} />
              <Text className="text-xs text-gray-600">Location tracked</Text>
            </div>
          )}

          {record.fcmTokens && record.fcmTokens.filter((token) => token.isActive).length > 0 && (
            <Text className="text-xs text-purple-600">
              {record.fcmTokens.filter((token) => token.isActive).length} device(s)
            </Text>
          )}
        </div>
      ),
    },
    {
      title: 'Referral & Rewards',
      key: 'referral',
      width: 150,
      render: (_, record) => (
        <div className="space-y-2">
          {record.referralReward > 0 && (
            <div className="flex items-center gap-1">
              <DollarOutlined className="text-green-600" size={12} />
              <Text className="text-sm font-semibold">₹{record.referralReward}</Text>
            </div>
          )}

          {record.referredUsers && record.referredUsers.length > 0 && (
            <Text className="text-xs text-blue-600 block">Referred: {record.referredUsers.length}</Text>
          )}

          {record.referredBy && <Text className="text-xs text-gray-600 block">Referred by someone</Text>}

          {record.referralCode && (
            <Text className="text-xs text-purple-600 font-mono block">Code: {record.referralCode}</Text>
          )}
        </div>
      ),
    },
    {
      title: 'Registration',
      key: 'registration',
      width: 120,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <CalendarOutlined className="text-gray-500" size={12} />
            <Text className="text-sm">{dayjs(record.createdAt).format('DD MMM YYYY')}</Text>
          </div>
          <Text className="text-xs text-gray-500 block">{dayjs(record.createdAt).fromNow()}</Text>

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
              <Button
                size="small"
                icon={<EyeOutlined />}
                onClick={() => navigate(`/vendor/${record._id}`)}
                className="text-blue-600"
              />
            </Tooltip>
            <Tooltip title="Edit Vendor">
              <Button
                size="small"
                icon={<EditOutlined />}
                onClick={() => {
                  setVendorProfile(record);
                  navigate(`/vendor/edit/${record._id}`);
                }}
                className="text-green-600"
              />
            </Tooltip>
            <Dropdown
              overlay={
                <Menu>
                  <Menu.Item key="profile" onClick={() => navigate(`/vendor/${record?._id}`)}>
                    View Full Profile
                  </Menu.Item>
                  <Menu.Item key="services">Manage Services</Menu.Item>
                  <Menu.Item key="kyc">KYC Details</Menu.Item>
                  <Menu.Item key="wallet">Wallet & Payments</Menu.Item>
                  <Menu.Divider />
                  <Menu.Item key="contact" className="text-blue-600">
                    Contact Vendor
                  </Menu.Item>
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
      <div className="flex justify-between items-start">
        <div>
          <Title level={2} className="!mb-1 !text-[#1976D2] flex items-center gap-3">
            <TeamOutlined style={{ fontSize: '28px' }} />
            Vendor Management
          </Title>
          <Text className="text-gray-600 text-base">
            Manage service providers, verification status, and platform access
          </Text>
        </div>
        <Space>
          {/* <Button icon={<ExportOutlined />} className="flex items-center">
            Export Vendors
          </Button> */}
          {/* <Button
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            onClick={() => {
              setVendorProfile({});
              navigate('/vendor/add');
            }}
            className="flex items-center"
          >
            Add Vendor
          </Button> */}
        </Space>
      </div>

      {/* Statistics Cards */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Total Vendors"
              value={stats.total}
              prefix={<TeamOutlined className="text-blue-600" />}
              valueStyle={{ color: '#1976D2' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Active Vendors"
              value={stats.active}
              prefix={<CheckCircleOutlined className="text-green-600" />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Verified"
              value={stats.verified}
              prefix={<SafetyOutlined className="text-green-600" />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="KYC Verified"
              value={stats.kycVerified}
              prefix={<SafetyOutlined className="text-purple-600" />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Online Now"
              value={stats.online}
              prefix={<WifiOutlined className="text-green-600" />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Available"
              value={stats.available}
              prefix={<CheckCircleOutlined className="text-blue-600" />}
              valueStyle={{ color: '#1976D2' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters and Search */}
      <Card className="mb-4" style={{ borderRadius: '8px' }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={8} lg={6}>
            <Search
              placeholder="Search vendors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              prefix={<SearchOutlined />}
              allowClear
            />
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select placeholder="Status" style={{ width: '100%' }} value={statusFilter} onChange={setStatusFilter}>
              <Option value="all">All Status</Option>
              <Option value="active">Active</Option>
              <Option value="blocked">Blocked</Option>
              <Option value="available">Available</Option>
              <Option value="unavailable">Unavailable</Option>
            </Select>
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select
              placeholder="Verification"
              style={{ width: '100%' }}
              value={verificationFilter}
              onChange={setVerificationFilter}
            >
              <Option value="all">All Verification</Option>
              <Option value="verified">Verified</Option>
              <Option value="kyc_verified">KYC Verified</Option>
              <Option value="email_verified">Email Verified</Option>
              <Option value="mobile_verified">Mobile Verified</Option>
              <Option value="pending">Pending</Option>
            </Select>
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select
              placeholder="Availability"
              style={{ width: '100%' }}
              value={availabilityFilter}
              onChange={setAvailabilityFilter}
            >
              <Option value="all">All Availability</Option>
              <Option value="online">Online</Option>
              <Option value="offline">Offline</Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6}>
            <DateRange dateRange={dateRange} setDateRange={setDateRange} />
          </Col>
          <Col xs={24} sm={12} md={4} lg={3}>
            <Button icon={<FilterOutlined />} style={{ width: '100%' }} className="flex items-center justify-center">
              Advanced
            </Button>
          </Col>
        </Row>
      </Card>

      {/* Vendors Table */}
      <Card
        title={
          <div className="flex items-center justify-between">
            <span className="text-[#1976D2] text-[16px] font-semibold">Vendor List</span>
            <Space>
              <Badge count={filteredData.length} showZero color="#1976D2" />
              <Text className="text-sm text-gray-500">{loading ? 'Loading...' : 'Vendors loaded'}</Text>
            </Space>
          </div>
        }
        className="hover:shadow-lg transition-shadow duration-300"
        style={{
          borderRadius: '12px',
          border: '1px solid #e0e0e0',
          overflow: 'hidden',
        }}
        styles={{
          body: { padding: 0 },
          header: { padding: '16px', borderBottom: '1px solid #f0f0f0' },
        }}
      >
        <Table
          columns={vendorColumns}
          dataSource={filteredData}
          rowKey="_id"
          loading={loading}
          size="middle"
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} vendors`,
            pageSize: 10,
            pageSizeOptions: ['10', '20', '50', '100'],
          }}
          scroll={{ x: 1600 }}
          className="homekrew-vendor-table"
          rowClassName={(record) =>
            `hover:bg-blue-50 transition-colors duration-200 ${
              record.isBlocked ? 'bg-red-50' : record.isVerified ? 'bg-green-50' : ''
            }`
          }
        />
      </Card>

      {/* Quick Actions Panel */}
      {/* <Card className="fixed bottom-4 right-4 shadow-lg z-50" style={{ borderRadius: '8px' }}>
        <Space>
          <Button size="small" type="primary">
            Bulk Actions
          </Button>
          <Button size="small">Export Selected</Button>
          <Button size="small">Send Notification</Button>
        </Space>
      </Card> */}
    </div>
  );
};

export default VendorList;
