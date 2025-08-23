import { useState } from 'react';
import dayjs from 'dayjs';
import { Table, Button, Card, Input, Typography, Select, Row, Col, Statistic, Badge, Space } from 'antd';
import {
  EyeOutlined,
  SafetyOutlined,
  SearchOutlined,
  FilterOutlined,
  ExportOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  WarningOutlined,
  DollarOutlined,
  FileTextOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

import { isArray } from 'lodash';
import Header from '@/components/ui/Header';
import { useAllKYCs } from '@/hooks/queries/useKycQueries';
import DateRange from '@/components/common/DateRange';
import { useVendorContainer } from '@/hooks/vendor/useVendorContainer';
import { ENDPOINTS } from '@/apis/endpoints';

const { Text } = Typography;
const { Search } = Input;
const { Option } = Select;

const VendorKYCList = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useAllKYCs();
  const { columns } = useVendorContainer();
  const kycs = isArray(data) ? data : [];

  const [dateRange, setDateRange] = useState([dayjs().subtract(31, 'day').startOf('day'), dayjs().endOf('day')]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [riskFilter, setRiskFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');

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

  return (
    <div className="w-full space-y-4 min-h-screen">
      <Header
        title="KYC Management"
        description="Manage system users and their permissions"
        icon={SafetyOutlined}
        actions={[
          {
            key: 'add',
            label: 'Add User',
            icon: <PlusOutlined />,
            onClick: () => {},
            type: 'primary',
          },
          {
            key: 'export',
            label: 'Export Users',
            icon: <ExportOutlined />,
            onClick: () => {},
          },
        ]}
      />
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
          columns={columns}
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
    </div>
  );
};

export default VendorKYCList;
