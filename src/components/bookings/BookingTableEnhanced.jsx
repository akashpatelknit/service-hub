import React, { useState, useMemo } from 'react';
import {
  Button,
  Card,
  Input,
  Select,
  Space,
  Table,
  Tag,
  Tooltip,
  Avatar,
  Dropdown,
  Badge,
  DatePicker,
  Row,
  Col,
  Statistic,
  Progress,
} from 'antd';
import {
  SearchOutlined,
  FilterOutlined,
  EyeOutlined,
  EditOutlined,
  MoreOutlined,
  CalendarOutlined,
  UserOutlined,
  ShopOutlined,
  DollarOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  CloseCircleOutlined,
  ReloadOutlined,
  ExportOutlined,
  PhoneOutlined,
  MailOutlined,
} from '@ant-design/icons';

const { RangePicker } = DatePicker;
const { Option } = Select;

const EnhancedBookingTable = ({
  tableData = [],
  loading = false,
  dateRange,
  setDateRange,
  title = 'Booking Management',
  currentView = 'all', // 'all', 'active', 'ongoing', 'completed', 'cancelled'
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [priceRange, setPriceRange] = useState([null, null]);

  // Mock data for demonstration
  const mockData = [
    {
      _id: '1',
      user: { firstName: 'John', lastName: 'Doe', phoneNumber: '+1234567890', email: 'john@example.com' },
      vendor: { firstName: 'Alice', lastName: 'Smith', phoneNumber: '+0987654321', email: 'alice@vendor.com' },
      service: { name: 'Plumbing Repair' },
      date: '2025-08-15',
      timeSlot: '10:00 AM - 12:00 PM',
      price: 150.0,
      status: 'confirmed',
      paymentStatus: 'paid',
      bookingId: 'BK001',
      priority: 'high',
    },
    {
      _id: '2',
      user: { firstName: 'Jane', lastName: 'Wilson', phoneNumber: '+1234567891', email: 'jane@example.com' },
      vendor: { firstName: 'Bob', lastName: 'Johnson', phoneNumber: '+0987654322', email: 'bob@vendor.com' },
      service: { name: 'Electrical Work' },
      date: '2025-08-16',
      timeSlot: '2:00 PM - 4:00 PM',
      price: 200.0,
      status: 'ongoing',
      paymentStatus: 'paid',
      bookingId: 'BK002',
      priority: 'medium',
    },
  ];

  const data = tableData.length > 0 ? tableData : mockData;

  // Status configurations
  const statusConfig = {
    pending: { color: 'orange', icon: <ClockCircleOutlined />, label: 'Pending' },
    confirmed: { color: 'blue', icon: <CheckCircleOutlined />, label: 'Confirmed' },
    ongoing: { color: 'processing', icon: <ExclamationCircleOutlined />, label: 'Ongoing' },
    completed: { color: 'success', icon: <CheckCircleOutlined />, label: 'Completed' },
    cancelled: { color: 'error', icon: <CloseCircleOutlined />, label: 'Cancelled' },
    canceled: { color: 'error', icon: <CloseCircleOutlined />, label: 'Cancelled' },
  };

  const paymentStatusConfig = {
    unpaid: { color: 'error', label: 'Unpaid' },
    paid: { color: 'success', label: 'Paid' },
    refunded: { color: 'processing', label: 'Refunded' },
    failed: { color: 'error', label: 'Failed' },
    pending: { color: 'warning', label: 'Pending' },
  };

  // Get unique services for filter
  const uniqueServices = [...new Set(data.map((item) => item.service?.name))].filter(Boolean);

  // Action menu items
  const getActionMenuItems = (record) => [
    {
      key: 'view',
      icon: <EyeOutlined />,
      label: 'View Details',
      onClick: () => console.log('View booking:', record._id),
    },
    {
      key: 'edit',
      icon: <EditOutlined />,
      label: 'Edit Booking',
      onClick: () => console.log('Edit booking:', record._id),
    },
    {
      type: 'divider',
    },
    {
      key: 'contact-user',
      icon: <PhoneOutlined />,
      label: 'Contact User',
      onClick: () => console.log('Contact user:', record.user?.phoneNumber),
    },
    {
      key: 'contact-vendor',
      icon: <ShopOutlined />,
      label: 'Contact Vendor',
      onClick: () => console.log('Contact vendor:', record.vendor?.phoneNumber),
    },
  ];

  const columns = [
    {
      title: 'ID',
      dataIndex: 'bookingId',
      key: 'bookingId',
      width: 120,
      render: (id, record) => <div className="font-medium text-blue-600">{id || `BK${record._id?.slice(-3)}`}</div>,
      sorter: (a, b) => (a.bookingId || '').localeCompare(b.bookingId || ''),
    },
    {
      title: 'Customer',
      dataIndex: 'user',
      key: 'user',
      width: 200,
      render: (user) => (
        <div className="flex items-center gap-3">
          <Avatar size={32} icon={<UserOutlined />} className="bg-blue-500" />
          <div>
            <div className="font-medium text-gray-900">
              {user?.firstName} {user?.lastName}
            </div>
            <div className="text-xs text-gray-500 flex items-center gap-1">
              <PhoneOutlined className="text-xs" />
              {user?.phoneNumber}
            </div>
          </div>
        </div>
      ),
      sorter: (a, b) => (a.user?.firstName || '').localeCompare(b.user?.firstName || ''),
    },
    {
      title: 'Vendor',
      dataIndex: 'vendor',
      key: 'vendor',
      width: 200,
      render: (vendor) => (
        <div className="flex items-center gap-3">
          {!vendor ? (
            <div className="flex items-center gap-2 text-gray-500">
              <Avatar size={32} icon={<ShopOutlined />} className="bg-gray-400" />
              <span className="text-sm">Not Assigned</span>
            </div>
          ) : (
            <>
              <Avatar size={32} icon={<ShopOutlined />} className="bg-green-500" />
              <div>
                <div className="font-medium text-gray-900">
                  {vendor?.firstName} {vendor?.lastName}
                </div>
                <div className="text-xs text-gray-500 flex items-center gap-1">
                  <PhoneOutlined className="text-xs" />
                  {vendor?.phoneNumber}
                </div>
              </div>
            </>
          )}
        </div>
      ),
      sorter: (a, b) => (a.vendor?.firstName || '').localeCompare(b.vendor?.firstName || ''),
    },
    {
      title: 'Service',
      dataIndex: ['service', 'name'],
      key: 'service',
      width: 150,
      render: (serviceName) => <div className="font-medium text-gray-800">{serviceName}</div>,
      sorter: (a, b) => (a.service?.name || '').localeCompare(b.service?.name || ''),
    },
    {
      title: 'Schedule',
      key: 'schedule',
      width: 180,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-sm font-medium">
            <CalendarOutlined className="text-blue-500" />
            {new Date(record.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <ClockCircleOutlined />
            {record.timeSlot}
          </div>
        </div>
      ),
      sorter: (a, b) => new Date(a.date) - new Date(b.date),
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      width: 120,
      render: (price) => (
        <div className="font-semibold text-green-600 flex items-center gap-1">
          <DollarOutlined />₹{price?.toFixed(2)}
        </div>
      ),
      sorter: (a, b) => (a.price || 0) - (b.price || 0),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (status) => {
        const config = statusConfig[status] || statusConfig.pending;
        return (
          <Tag color={config.color} icon={config.icon} className="font-medium">
            {config.label}
          </Tag>
        );
      },
      filters: Object.keys(statusConfig).map((key) => ({
        text: statusConfig[key].label,
        value: key,
      })),
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Payment',
      dataIndex: 'paymentStatus',
      key: 'paymentStatus',
      width: 120,
      render: (paymentStatus) => {
        const config = paymentStatusConfig[paymentStatus] || paymentStatusConfig.pending;
        return (
          <Tag color={config.color} className="font-medium">
            {config.label}
          </Tag>
        );
      },
      filters: Object.keys(paymentStatusConfig).map((key) => ({
        text: paymentStatusConfig[key].label,
        value: key,
      })),
      onFilter: (value, record) => record.paymentStatus === value,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 80,
      fixed: 'right',
      render: (_, record) => (
        <Dropdown menu={{ items: getActionMenuItems(record) }} trigger={['click']} placement="bottomRight">
          <Button type="text" icon={<MoreOutlined />} className="flex items-center justify-center" />
        </Dropdown>
      ),
    },
  ];

  // Advanced filtering logic
  const filteredData = useMemo(() => {
    let filtered = data;

    // Search filter
    if (search) {
      filtered = filtered.filter((item) => {
        const searchTerm = search.toLowerCase();
        return (
          item?.user?.firstName?.toLowerCase().includes(searchTerm) ||
          item?.user?.lastName?.toLowerCase().includes(searchTerm) ||
          item?.user?.email?.toLowerCase().includes(searchTerm) ||
          item?.user?.phoneNumber?.toLowerCase().includes(searchTerm) ||
          item?.vendor?.firstName?.toLowerCase().includes(searchTerm) ||
          item?.vendor?.lastName?.toLowerCase().includes(searchTerm) ||
          item?.vendor?.email?.toLowerCase().includes(searchTerm) ||
          item?.vendor?.phoneNumber?.toLowerCase().includes(searchTerm) ||
          item?.service?.name?.toLowerCase().includes(searchTerm) ||
          item?.bookingId?.toLowerCase().includes(searchTerm)
        );
      });
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((item) => item.status === statusFilter);
    }

    // Payment filter
    if (paymentFilter !== 'all') {
      filtered = filtered.filter((item) => item.paymentStatus === paymentFilter);
    }

    // Service filter
    if (serviceFilter !== 'all') {
      filtered = filtered.filter((item) => item.service?.name === serviceFilter);
    }

    // Price range filter
    if (priceRange[0] !== null || priceRange[1] !== null) {
      filtered = filtered.filter((item) => {
        const price = item.price || 0;
        const min = priceRange[0] || 0;
        const max = priceRange[1] || Infinity;
        return price >= min && price <= max;
      });
    }

    return filtered;
  }, [search, statusFilter, paymentFilter, serviceFilter, priceRange, data]);

  // Statistics calculation
  const stats = useMemo(() => {
    const total = filteredData.length;
    const completed = filteredData.filter((item) => item.status === 'completed').length;
    const ongoing = filteredData.filter((item) => item.status === 'ongoing').length;
    const pending = filteredData.filter((item) => item.status === 'pending').length;
    const totalRevenue = filteredData.reduce((sum, item) => sum + (item.price || 0), 0);

    return { total, completed, ongoing, pending, totalRevenue };
  }, [filteredData]);

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setPaymentFilter('all');
    setServiceFilter('all');
    setPriceRange([null, null]);
  };

  return (
    <div className="space-y-6">
      {/* Main Table Card */}
      <Card
        title={
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-semibold text-gray-800 m-0">{title}</h3>
              <Badge count={filteredData.length} showZero color="#1890ff" />
            </div>
            <div className="flex items-center gap-2">
              <Button icon={<ReloadOutlined />} onClick={() => window.location.reload()}>
                Refresh
              </Button>
              <Button icon={<ExportOutlined />} type="primary">
                Export
              </Button>
            </div>
          </div>
        }
        className="shadow-sm"
        styles={{ body: { padding: 0 } }}
      >
        {/* Advanced Filters */}
        <div className="p-4 bg-gray-50 border-b">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} md={8} lg={6}>
              <Input
                placeholder="Search bookings..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                prefix={<SearchOutlined className="text-gray-400" />}
                allowClear
              />
            </Col>
            <Col xs={24} sm={12} md={8} lg={4}>
              <Select
                placeholder="Status"
                value={statusFilter}
                onChange={setStatusFilter}
                className="w-full"
                allowClear
              >
                <Option value="all">All Status</Option>
                {Object.keys(statusConfig).map((status) => (
                  <Option key={status} value={status}>
                    {statusConfig[status].label}
                  </Option>
                ))}
              </Select>
            </Col>
            <Col xs={24} sm={12} md={8} lg={4}>
              <Select
                placeholder="Payment"
                value={paymentFilter}
                onChange={setPaymentFilter}
                className="w-full"
                allowClear
              >
                <Option value="all">All Payments</Option>
                {Object.keys(paymentStatusConfig).map((status) => (
                  <Option key={status} value={status}>
                    {paymentStatusConfig[status].label}
                  </Option>
                ))}
              </Select>
            </Col>
            <Col xs={24} sm={12} md={8} lg={4}>
              <Select
                placeholder="Service"
                value={serviceFilter}
                onChange={setServiceFilter}
                className="w-full"
                allowClear
              >
                <Option value="all">All Services</Option>
                {uniqueServices.map((service) => (
                  <Option key={service} value={service}>
                    {service}
                  </Option>
                ))}
              </Select>
            </Col>
            <Col xs={24} sm={12} md={8} lg={6}>
              <RangePicker
                placeholder={['Start Date', 'End Date']}
                value={dateRange}
                onChange={setDateRange}
                className="w-full"
              />
            </Col>
          </Row>

          {(search || statusFilter !== 'all' || paymentFilter !== 'all' || serviceFilter !== 'all') && (
            <div className="mt-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">
                Showing {filteredData.length} of {data.length} bookings
              </span>
              <Button size="small" onClick={clearFilters}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>

        {/* Table */}
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="_id"
          loading={loading}
          // scroll={{ x: 1200 }}
          pagination={{
            total: filteredData.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} bookings`,
            style: { marginRight: 16 },
          }}
          rowClassName={(record) => {
            const now = new Date();
            const bookingDate = new Date(record.date);
            const isOverdue = bookingDate < now && record.status === 'pending';
            return isOverdue ? 'bg-red-50' : '';
          }}
        />
      </Card>
    </div>
  );
};

export default EnhancedBookingTable;
