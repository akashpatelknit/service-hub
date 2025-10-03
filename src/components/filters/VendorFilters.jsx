import { Row, Col, Select, Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import DateRange from '@/components/common/DateRange';

const { Search } = Input;
const { Option } = Select;

const VendorFilters = ({ filters, onFilterChange, dateRange, onDateRangeChange }) => {
  const handleSearchChange = (e) => {
    const value = e.target.value;
    onFilterChange({
      search: value,
      page: 1,
    });
  };

  // Handle status filter change
  const handleStatusChange = (value) => {
    onFilterChange({
      status: value === 'all' ? '' : value,
      page: 1,
    });
  };

  // Handle verification filter change
  const handleVerificationChange = (value) => {
    onFilterChange({
      kycStatus: value === 'all' ? '' : value,
      page: 1,
    });
  };

  return (
    <Row gutter={[16, 16]} align="middle">
      <Col xs={24} sm={12} md={8} lg={6}>
        <Search
          placeholder="Search vendors..."
          value={filters.search}
          onChange={handleSearchChange}
          prefix={<SearchOutlined />}
          allowClear
        />
      </Col>
      <Col xs={12} sm={6} md={4} lg={3}>
        <Select
          placeholder="Status"
          style={{ width: '100%' }}
          value={filters.status || undefined}
          onChange={handleStatusChange}
          allowClear
        >
          <Option value="all">All Status</Option>
          <Option value="active">Active</Option>
          <Option value="blocked">Blocked</Option>
          <Option value="available">Available</Option>
          <Option value="unavailable">Unavailable</Option>
        </Select>
      </Col>
      <Col xs={12} sm={6} md={4} lg={3}>
        <Select
          placeholder="Kyc Status"
          style={{ width: '100%' }}
          value={filters.verification || undefined}
          onChange={handleVerificationChange}
          allowClear
        >
          <Option value="approved">Approved</Option>
          <Option value="rejected">Rejected</Option>
          <Option value="incomplete">Incomplete</Option>
          <Option value="pending">Pending</Option>
        </Select>
      </Col>
      <Col xs={24} sm={12} md={8} lg={6}>
        <DateRange dateRange={dateRange} setDateRange={onDateRangeChange} />
      </Col>
    </Row>
  );
};

export default VendorFilters;
