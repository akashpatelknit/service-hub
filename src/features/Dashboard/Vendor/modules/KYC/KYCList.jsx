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
import PageHeader from '@/components/common/PageHeader';
import KYCStats from '@/components/stats/KYCStats';
import DataTable from '@/components/table/DataTable';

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
      <PageHeader title="KYC Management" subtitle="Manage system users and their permissions" />

      <KYCStats stats={stats} />
      <Row gutter={[12, 12]} align="middle">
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
          <Select placeholder="Payment" style={{ width: '100%' }} value={paymentFilter} onChange={setPaymentFilter}>
            <Option value="all">All Payments</Option>
            <Option value="verified">Verified</Option>
            <Option value="pending">Pending</Option>
          </Select>
        </Col>
        <Col xs={24} sm={12} md={8} lg={6}>
          <DateRange dateRange={dateRange} setDateRange={setDateRange} />
        </Col>
      </Row>

      <DataTable
        columns={columns}
        tableData={filteredKycs}
        loading={isLoading}
        size="middle"
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} KYC applications`,
          pageSize: 10,
          pageSizeOptions: ['10', '20', '50', '100'],
        }}
      />
    </div>
  );
};

export default VendorKYCList;
