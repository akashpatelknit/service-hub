import { useState } from 'react';
import dayjs from 'dayjs';
import {
  Table,
  Button,
  Card,
  Flex,
  Input,
  Tag,
  Tooltip,
  Typography,
  Select,
  Row,
  Col,
  Statistic,
  Badge,
  Avatar,
  Progress,
  Space,
  Dropdown,
  Menu,
} from 'antd';
import {
  EyeOutlined,
  SafetyOutlined,
  SearchOutlined,
  FilterOutlined,
  ExportOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
  WarningOutlined,
  DollarOutlined,
  UserOutlined,
  FileTextOutlined,
  CalendarOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

import DateRange from '../../../../../components/DateRange';
import { useAllKYCs } from '../../../../../hooks/queries/useKycQueries';
import { isArray } from 'lodash';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

const VendorKYCList = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useAllKYCs();
  const kycs = isArray(data) ? data : [];

  console.log(kycs, data);

  const [dateRange, setDateRange] = useState([dayjs().subtract(31, 'day').startOf('day'), dayjs().endOf('day')]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [riskFilter, setRiskFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');

  // Filter KYC applications
  const filteredKycs = kycs.filter((kyc) => {
    const matchesSearch =
      search === '' ||
      `${kyc.vendor?.firstName} ${kyc.vendor?.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      kyc.vendor?.email?.toLowerCase().includes(search.toLowerCase()) ||
      kyc.phoneNumber?.includes(search);

    const matchesStatus = statusFilter === 'all' || kyc.kycStatus === statusFilter;
    const matchesRisk = riskFilter === 'all' || kyc.riskLevel === riskFilter;
    const matchesPayment =
      paymentFilter === 'all' ||
      (paymentFilter === 'verified' && kyc.isKYCPaymentVerified) ||
      (paymentFilter === 'pending' && !kyc.isKYCPaymentVerified);

    return matchesSearch && matchesStatus && matchesRisk && matchesPayment;
  });

  // Calculate statistics
  const stats = {
    total: kycs.length,
    pending: kycs.filter((kyc) => kyc.kycStatus === 'pending').length,
    approved: kycs.filter((kyc) => kyc.kycStatus === 'approved').length,
    rejected: kycs.filter((kyc) => kyc.kycStatus === 'rejected').length,
    underReview: kycs.filter((kyc) => kyc.kycStatus === 'under_review').length,
    paymentVerified: kycs.filter((kyc) => kyc.isKYCPaymentVerified).length,
    highRisk: kycs.filter((kyc) => kyc.riskLevel === 'high').length,
  };

  const getStatusColor = (status) => {
    const colors = {
      incomplete: 'default',
      pending: 'orange',
      approved: 'green',
      rejected: 'red',
      expired: 'volcano',
      under_review: 'purple',
    };
    return colors[status] || 'default';
  };

  const getStatusIcon = (status) => {
    const icons = {
      incomplete: <ClockCircleOutlined />,
      pending: <ClockCircleOutlined />,
      approved: <CheckCircleOutlined />,
      rejected: <CloseCircleOutlined />,
      expired: <WarningOutlined />,
      under_review: <EyeOutlined />,
    };
    return icons[status] || <ClockCircleOutlined />;
  };

  const getRiskColor = (risk) => {
    const colors = {
      low: 'green',
      medium: 'orange',
      high: 'red',
    };
    return colors[risk] || 'default';
  };

  const getCompletionPercentage = (kyc) => {
    let completed = 0;
    const total = 10;

    if (kyc.firstName && kyc.lastName) completed++;
    if (kyc.email) completed++;
    if (kyc.phoneNumber) completed++;
    if (kyc.dob) completed++;
    if (kyc.addresses && kyc.addresses.length > 0) completed++;
    if (kyc.primaryDocument) completed++;
    if (kyc.selfieImage) completed++;
    if (kyc.purpose) completed++;
    if (kyc.isKYCPaymentVerified) completed++;
    if (kyc.kycStatus === 'approved') completed++;

    return Math.round((completed / total) * 100);
  };

  const kycColumns = [
    {
      title: 'Vendor Information',
      key: 'vendor',
      width: 280,
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar size={48} className="border-2 border-gray-200" icon={<UserOutlined />}>
              {record.vendor?.firstName?.[0]}
              {record.vendor?.lastName?.[0]}
            </Avatar>
            {record.isKYCVerified && (
              <CheckCircleOutlined
                className="absolute -bottom-1 -right-1 text-green-600 bg-white rounded-full"
                style={{ fontSize: '16px' }}
              />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Text
                className="text-[#1976D2] font-semibold cursor-pointer hover:underline truncate"
                onClick={() => navigate(`/kyc/${record._id}`)}
              >
                {record.vendor?.firstName} {record.vendor?.lastName}
              </Text>
            </div>
            <Text className="text-gray-600 text-sm block truncate">{record.vendor?.email}</Text>
            <Text className="text-gray-500 text-xs block">{record.phoneNumber}</Text>
          </div>
        </div>
      ),
    },
    {
      title: 'KYC Progress',
      key: 'progress',
      width: 200,
      render: (_, record) => {
        const percentage = getCompletionPercentage(record);
        return (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Text className="text-sm font-medium">Completion</Text>
              <Text className="text-sm">{percentage}%</Text>
            </div>
            <Progress
              percent={percentage}
              size="small"
              strokeColor={percentage === 100 ? '#52c41a' : '#1890ff'}
              showInfo={false}
            />
            <div className="flex items-center gap-2">
              <FileTextOutlined className="text-gray-500" size={12} />
              <Text className="text-xs text-gray-600">
                Documents: {record.primaryDocument ? '1' : '0'}
                {record.secondaryDocument ? '+1' : ''}
              </Text>
            </div>
          </div>
        );
      },
    },
    {
      title: 'Document & Verification',
      key: 'documents',
      width: 180,
      render: (_, record) => (
        <div className="space-y-2">
          {record.primaryDocument && (
            <Tooltip title={`Document: ${record.primaryDocument.number}`}>
              <Tag color="blue" className="mb-1">
                {record.primaryDocument.type?.toUpperCase()}
              </Tag>
            </Tooltip>
          )}

          <div className="flex items-center gap-2">
            <DollarOutlined className="text-green-600" size={12} />
            <Tag color={record.isKYCPaymentVerified ? 'green' : 'red'} size="small">
              Payment {record.isKYCPaymentVerified ? 'Verified' : 'Pending'}
            </Tag>
          </div>

          {record.kycAmount && <Text className="text-xs text-gray-600 block">Amount: ₹{record.kycAmount}</Text>}
        </div>
      ),
    },
    {
      title: 'Status & Risk',
      key: 'status',
      width: 150,
      render: (_, record) => (
        <div className="space-y-2">
          <div className="flex items-center gap-1">
            {getStatusIcon(record.kycStatus)}
            <Tag color={getStatusColor(record.kycStatus)} className="mb-1">
              {record.kycStatus?.replace('_', ' ').toUpperCase()}
            </Tag>
          </div>

          <Tag color={getRiskColor(record.riskLevel)} size="small">
            {record.riskLevel?.toUpperCase()} RISK
          </Tag>

          {record.riskScore && (
            <div className="flex items-center gap-1">
              <Text className="text-xs text-gray-600">Score: {record.riskScore}/100</Text>
            </div>
          )}

          {record.isManualReviewRequired && (
            <Badge status="warning" text={<Text className="text-xs">Manual Review</Text>} />
          )}
        </div>
      ),
    },
    {
      title: 'Timeline',
      key: 'timeline',
      width: 160,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <CalendarOutlined className="text-gray-500" size={12} />
            <Text className="text-sm">{dayjs(record.submittedAt).format('DD MMM YYYY')}</Text>
          </div>
          <Text className="text-xs text-gray-500 block">{dayjs(record.submittedAt).format('HH:mm')}</Text>

          {record.verifiedAt && (
            <div className="flex items-center gap-2">
              <CheckCircleOutlined className="text-green-600" size={12} />
              <Text className="text-xs text-green-600">Verified: {dayjs(record.verifiedAt).format('DD MMM')}</Text>
            </div>
          )}

          {record.reason && (
            <Tooltip title={record.reason}>
              <Text className="text-xs text-red-600 truncate block">Reason: {record.reason}</Text>
            </Tooltip>
          )}
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      render: (_, record) => (
        <Space direction="vertical" size="small" className="w-full">
          <Space size="small">
            <Tooltip title="View Details">
              <Button
                onClick={() => navigate(`/kyc/${record._id}`)}
                shape="circle"
                size="small"
                icon={<EyeOutlined />}
                className="text-blue-600"
              />
            </Tooltip>

            {record.kycStatus === 'pending' && (
              <Tooltip title="Quick Approve">
                <Button shape="circle" size="small" icon={<CheckCircleOutlined />} className="text-green-600" />
              </Tooltip>
            )}
          </Space>

          <Dropdown
            overlay={
              <Menu>
                <Menu.Item key="view">View Full Profile</Menu.Item>
                <Menu.Item key="documents">View Documents</Menu.Item>
                <Menu.Item key="history">Verification History</Menu.Item>
                <Menu.Divider />
                {record.kycStatus === 'pending' && (
                  <>
                    <Menu.Item key="approve" className="text-green-600">
                      Approve KYC
                    </Menu.Item>
                    <Menu.Item key="reject" className="text-red-600">
                      Reject KYC
                    </Menu.Item>
                  </>
                )}
                {record.kycStatus === 'approved' && (
                  <Menu.Item key="revoke" className="text-orange-600">
                    Revoke Approval
                  </Menu.Item>
                )}
              </Menu>
            }
            trigger={['click']}
          >
            <Button size="small" type="text" className="text-gray-600">
              More
            </Button>
          </Dropdown>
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
            <SafetyOutlined style={{ fontSize: '28px' }} />
            KYC Management
          </Title>
          <Text className="text-gray-600 text-base">Manage vendor verification and compliance documentation</Text>
        </div>
        <Space>
          <Button icon={<ExportOutlined />} className="flex items-center">
            Export KYC Data
          </Button>
        </Space>
      </div>

      {/* Statistics Cards */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Total Applications"
              value={stats.total}
              prefix={<FileTextOutlined className="text-blue-600" />}
              valueStyle={{ color: '#1976D2' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Pending Review"
              value={stats.pending}
              prefix={<ClockCircleOutlined className="text-orange-600" />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Approved"
              value={stats.approved}
              prefix={<CheckCircleOutlined className="text-green-600" />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Under Review"
              value={stats.underReview}
              prefix={<EyeOutlined className="text-purple-600" />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Payment Verified"
              value={stats.paymentVerified}
              prefix={<DollarOutlined className="text-green-600" />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="High Risk"
              value={stats.highRisk}
              prefix={<WarningOutlined className="text-red-600" />}
              valueStyle={{ color: '#ff4d4f' }}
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
              <Option value="pending">Pending</Option>
              <Option value="approved">Approved</Option>
              <Option value="rejected">Rejected</Option>
              <Option value="under_review">Under Review</Option>
              <Option value="incomplete">Incomplete</Option>
            </Select>
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select placeholder="Risk Level" style={{ width: '100%' }} value={riskFilter} onChange={setRiskFilter}>
              <Option value="all">All Risk</Option>
              <Option value="low">Low Risk</Option>
              <Option value="medium">Medium Risk</Option>
              <Option value="high">High Risk</Option>
            </Select>
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select placeholder="Payment" style={{ width: '100%' }} value={paymentFilter} onChange={setPaymentFilter}>
              <Option value="all">All Payments</Option>
              <Option value="verified">Verified</Option>
              <Option value="pending">Pending</Option>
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

      {/* KYC Applications Table */}
      <Card
        title={
          <div className="flex items-center justify-between">
            <span className="text-[#1976D2] text-[16px] font-semibold">KYC Applications</span>
            <Space>
              <Badge count={filteredKycs.length} showZero color="#1976D2" />
              <Text className="text-sm text-gray-500">{isLoading ? 'Loading...' : 'Applications loaded'}</Text>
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
          columns={kycColumns}
          dataSource={filteredKycs}
          rowKey="_id"
          loading={isLoading}
          size="middle"
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} KYC applications`,
            pageSize: 10,
            pageSizeOptions: ['10', '20', '50', '100'],
          }}
          bordered={true}
          className="homekrew-kyc-table"
          rowClassName={(record) =>
            `hover:bg-blue-50 transition-colors duration-200 ${
              record.kycStatus === 'rejected'
                ? 'bg-red-50'
                : record.kycStatus === 'approved'
                  ? 'bg-green-50'
                  : record.isManualReviewRequired
                    ? 'bg-orange-50'
                    : ''
            }`
          }
        />
      </Card>

      {/* Quick Actions Panel */}
      {/* <Card className="fixed bottom-4 right-4 shadow-lg z-50" style={{ borderRadius: '8px' }}>
        <Space>
          <Button size="small" type="primary">
            Bulk Approve
          </Button>
          <Button size="small">Export Selected</Button>
          <Button size="small" danger>
            Bulk Reject
          </Button>
        </Space>
      </Card> */}
    </div>
  );
};

export default VendorKYCList;
