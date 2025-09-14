import {
  Button,
  Card,
  Flex,
  Space,
  Table,
  Tag,
  Typography,
  Avatar,
  Badge,
  Tooltip,
  Input,
  Select,
  Row,
  Col,
  Statistic,
  Dropdown,
  Menu,
} from 'antd';
import DateRange from '../DateRange';
import dayjs from 'dayjs';
import { capitalize } from 'lodash';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

import {
  EyeOutlined,
  ShoppingCartOutlined,
  ClockCircleOutlined,
  EnvironmentOutlined,
  CreditCardOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  LoadingOutlined,
  CloseCircleOutlined,
  EditOutlined,
  PrinterOutlined,
  MailOutlined,
  SearchOutlined,
  FilterOutlined,
  ExportOutlined,
  MoreOutlined,
} from '@ant-design/icons';
import { useOrders } from '@/hooks/queries/useOrderQueries';
import { useOrderMutations } from '@/hooks/mutations/useOrderMutations';
import Address from '@/components/common/Address';

const { Text } = Typography;
const { Search } = Input;
const { Option } = Select;

const OrderTable = ({ dateRange, setDateRange, loading }) => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');

  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    sortBy: 'createdAt',
    sortOrder: 'desc',
    orderStatus: 'all',
    paymentStatus: 'all',
    userType: 'all',
    userId: '',
    dateFrom: '',
    dateTo: '',
    search: '',
  });

  const { data, isLoading } = useOrders(filters);
  const updateStatusMutation = useOrderMutations();
  const tableData = data?.orders || [];

  const handleStatusUpdate = (orderId, orderStatus) => {
    updateStatusMutation.mutate({ orderId, orderStatus });
  };

  // Filter orders based on search and filters
  const filteredData =
    tableData?.filter((order) => {
      const matchesSearch =
        searchText === '' ||
        order.orderId.toLowerCase().includes(searchText.toLowerCase()) ||
        order.customerName?.toLowerCase().includes(searchText.toLowerCase()) ||
        order.userId?.email?.toLowerCase().includes(searchText.toLowerCase());

      return matchesSearch;
    }) || [];

  const stats = {
    total: filteredData.length,
    pending: filteredData.filter((order) => order.orderStatus === 'pending').length,
    confirmed: filteredData.filter((order) => order.orderStatus === 'confirmed').length,
    delivered: filteredData.filter((order) => order.orderStatus === 'delivered').length,
    totalRevenue: filteredData.reduce((sum, order) => sum + order.totalAmount, 0),
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: <ClockCircleOutlined className="text-orange-600" />,
      confirmed: <CheckCircleOutlined className="text-blue-600" />,
      shipped: <LoadingOutlined className="text-purple-600" />,
      delivered: <CheckCircleOutlined className="text-green-600" />,
      cancelled: <CloseCircleOutlined className="text-red-600" />,
    };
    return icons[status] || <ExclamationCircleOutlined />;
  };

  const getPaymentStatusIcon = (status) => {
    const icons = {
      pending: <ClockCircleOutlined className="text-orange-600" />,
      paid: <CheckCircleOutlined className="text-green-600" />,
      failed: <CloseCircleOutlined className="text-red-600" />,
      refunded: <ExclamationCircleOutlined className="text-blue-600" />,
    };
    return icons[status] || <ExclamationCircleOutlined />;
  };

  const orderStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

  const columns = [
    {
      title: 'Order ID',
      dataIndex: 'orderId',
      key: 'orderId',
      width: 160,
      render: (orderId, record) => (
        <div className="space-y-1">
          <Text
            className="text-[#1976D2] font-semibold cursor-pointer hover:underline"
            onClick={() => navigate(`/order/${record._id}`)}
          >
            {orderId}
          </Text>
          <div className="flex items-center gap-1">
            <ClockCircleOutlined className="text-gray-500" size={12} />
            <Text className="text-xs text-gray-500">{dayjs(record.timestamps?.orderPlacedAt).format('DD MMM')}</Text>
          </div>
        </div>
      ),
    },
    {
      title: 'Products',
      key: 'products',
      width: 280,
      render: (_, record) => (
        <div className="space-y-2">
          {record.products?.slice(0, 2).map((product, index) => (
            <div key={product?._id || index} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg overflow-hidden border border-gray-200 flex-shrink-0">
                {product?.image ? (
                  <img
                    src={product?.image}
                    alt={product?.productName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400 text-xs">
                  <ShoppingCartOutlined />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <Text className="font-medium text-sm block truncate">{product?.productName}</Text>
                <Text className="text-gray-500 text-xs">
                  Qty: {product?.quantity} × ₹{product?.price.toFixed(2)}
                </Text>
              </div>
            </div>
          ))}
          {record.products?.length > 2 && (
            <div className="flex items-center gap-2 mt-1">
              <Badge count={record.products.length - 2} size="small" color="#1976D2" />
              <Text className="text-xs text-gray-500">more items</Text>
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Customer',
      key: 'customer',
      width: 200,
      render: (_, record) => (
        <div className="space-y-1">
          <Text className="font-medium block">
            {record.customerName || `${record.userId?.firstName} ${record.userId?.lastName}`}
          </Text>
          <Text className="text-gray-500 text-sm block truncate">{record.userId?.email}</Text>
          <Text className="text-gray-500 text-xs">{record.userId?.phoneNumber}</Text>
        </div>
      ),
    },
    {
      title: 'Amount',
      key: 'amount',
      width: 100,
      align: 'right',
      render: (_, record) => (
        <div className="text-right">
          <Text className="font-semibold text-lg block">₹{record.totalAmount?.toFixed(2)}</Text>
          <div className="flex items-center justify-end gap-1 mt-1">
            <Badge count={record.productCount || record.products?.length} size="small" color="#1976D2" />
            <Text className="text-xs text-gray-500">items</Text>
          </div>
        </div>
      ),
    },
    {
      title: 'Payment',
      key: 'payment',
      width: 150,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1">
            {getPaymentStatusIcon(record.payment?.paymentStatus)}
            <Tag
              color={
                record.payment?.paymentStatus === 'paid'
                  ? 'green'
                  : record.payment?.paymentStatus === 'failed'
                    ? 'red'
                    : record.payment?.paymentStatus === 'refunded'
                      ? 'blue'
                      : 'orange'
              }
              size="small"
            >
              {capitalize(record.payment?.paymentStatus || 'pending')}
            </Tag>{' '}
          </div>
          <div className="flex items-center gap-1">
            <CreditCardOutlined className="text-gray-500" size={12} />
            <Text className="text-xs text-gray-600">{capitalize(record.payment?.paymentMethod || 'N/A')}</Text>
          </div>
          {record.payment?.transactionId && (
            <Text className="text-xs text-gray-500 font-mono truncate block" style={{ maxWidth: '100px' }}>
              {record.payment.transactionId}
            </Text>
          )}
        </div>
      ),
    },
    {
      title: 'Status',
      key: 'status',
      width: 120,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1">
            {getStatusIcon(record.orderStatus)}
            <Tag
              color={
                record.orderStatus === 'delivered'
                  ? 'green'
                  : record.orderStatus === 'shipped'
                    ? 'purple'
                    : record.orderStatus === 'confirmed'
                      ? 'blue'
                      : record.orderStatus === 'cancelled'
                        ? 'red'
                        : 'orange'
              }
            >
              {capitalize(record.orderStatus)}
            </Tag>
          </div>
          <Text className="text-xs text-gray-500">
            {record.orderAge !== undefined && (record.orderAge === 0 ? 'Today' : `${record.orderAge} days ago`)}
          </Text>
        </div>
      ),
    },
    {
      title: 'Delivery Address',
      key: 'address',
      width: 200,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-start gap-1">
            <EnvironmentOutlined className="text-gray-500 mt-1" size={12} />
            <Address address={record.address} />
          </div>
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 110,
      align: 'center',
      fixed: 'right',
      render: (_, record) => (
        <Space direction="vertical" size="small" className="w-full">
          <Space size="small">
            <Tooltip title="View Order">
              <Button
                size="small"
                onClick={() => navigate(`/order/${record._id}`)}
                icon={<EyeOutlined />}
                className="text-blue-600"
              />
            </Tooltip>
            <Tooltip title="Edit Order">
              <Button size="small" icon={<EditOutlined />} className="text-green-600" />
            </Tooltip>
            <Dropdown
              overlay={
                <Menu>
                  <Menu.Item key="print" icon={<PrinterOutlined />}>
                    Print Invoice
                  </Menu.Item>
                  <Menu.Item key="email" icon={<MailOutlined />}>
                    Email Customer
                  </Menu.Item>
                  <Menu.Divider />
                  <Menu.SubMenu key="status" title="Update Status">
                    {orderStatuses.map((status) => (
                      <Menu.Item key={`status-${status}`} onClick={() => handleStatusUpdate(record._id, status)}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </Menu.Item>
                    ))}
                  </Menu.SubMenu>
                  {record.orderStatus !== 'cancelled' && (
                    <Menu.Item key="cancel" className="text-red-600">
                      Cancel Order
                    </Menu.Item>
                  )}
                </Menu>
              }
              trigger={['click']}
              placement="bottomRight"
            >
              <Button size="small" type="text" className="text-gray-600">
                <MoreOutlined />
              </Button>
            </Dropdown>
          </Space>
        </Space>
      ),
    },
  ];

  return (
    <div className="w-full space-y-6">
      {/* Statistics Cards */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '8px' }}>
            <Statistic
              title="Total Orders"
              value={stats.total}
              prefix={<ShoppingCartOutlined className="text-blue-600" />}
              valueStyle={{ color: '#1976D2' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '8px' }}>
            <Statistic
              title="Pending Orders"
              value={stats.pending}
              prefix={<ClockCircleOutlined className="text-orange-600" />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '8px' }}>
            <Statistic
              title="Delivered"
              value={stats.delivered}
              prefix={<CheckCircleOutlined className="text-green-600" />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '8px' }}>
            <Statistic
              title="Total Revenue"
              value={stats.totalRevenue}
              prefix="₹"
              precision={2}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters and Search */}
      <Card className="mb-4" style={{ borderRadius: '8px' }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={8} lg={6}>
            <Search
              placeholder="Search orders..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              prefix={<SearchOutlined />}
              allowClear
            />
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select
              placeholder="Order Status"
              style={{ width: '100%' }}
              value={filters.orderStatus}
              allowClear
              onChange={(value) => setFilters({ ...filters, orderStatus: value })}
            >
              <Option value="all">All Status</Option>
              <Option value="pending">Pending</Option>
              <Option value="confirmed">Confirmed</Option>
              <Option value="shipped">Shipped</Option>
              <Option value="delivered">Delivered</Option>
              <Option value="cancelled">Cancelled</Option>
            </Select>
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select
              placeholder="Payment Status"
              style={{ width: '100%' }}
              value={filters.paymentStatus}
              allowClear
              onChange={(value) => setFilters({ ...filters, paymentStatus: value })}
            >
              <Option value="all">All Payments</Option>
              <Option value="paid">Paid</Option>
              <Option value="pending">Pending</Option>
              <Option value="failed">Failed</Option>
              <Option value="refunded">Refunded</Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6}>
            <DateRange
              dateRange={dateRange}
              setDateRange={(range) => {
                setDateRange(range);
                setFilters({
                  ...filters,
                  dateFrom: range[0] ? dayjs(range[0]).startOf('day').toISOString() : '',
                  dateTo: range[1] ? dayjs(range[1]).endOf('day').toISOString() : '',
                });
              }}
            />
          </Col>
          <Col xs={24} sm={12} md={4} lg={3}>
            <Button icon={<FilterOutlined />} style={{ width: '100%' }} className="flex items-center justify-center">
              Advanced
            </Button>
          </Col>
        </Row>
      </Card>

      {/* Orders Table */}
      <Card
        title={
          <div className="flex items-center justify-between">
            <span className="text-[#1976D2] text-[16px] font-semibold">Order Management</span>
            <Space>
              <Badge count={filteredData.length} showZero color="#1976D2" />
              <Button icon={<ExportOutlined />} size="small">
                Export
              </Button>
            </Space>
          </div>
        }
        styles={{
          body: { padding: 0 },
          header: { padding: '16px', borderBottom: '1px solid #f0f0f0' },
        }}
      >
        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="_id"
          loading={isLoading}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${data?.pagination?.totalOrders} orders`,
            pageSize: filters.pageSize,
            pageSizeOptions: ['10', '20', '50', '100'],
            total: data?.pagination?.totalOrders,
            onChange: (value) => setFilters({ ...filters, limit: value * filters.limit }),
          }}
          scroll={{ x: 1400 }}
          className="homekrew-order-table"
          rowClassName={(record) =>
            `hover:bg-blue-50 transition-colors duration-200 ${
              record.orderStatus === 'cancelled'
                ? 'bg-red-50'
                : record.orderStatus === 'delivered'
                  ? 'bg-green-50'
                  : record.payment?.paymentStatus === 'failed'
                    ? 'bg-orange-50'
                    : ''
            }`
          }
        />
      </Card>
    </div>
  );
};

export default OrderTable;
