import { Button, Space, Tag, Typography, Badge, Input, Select, Row, Col, Dropdown, Menu } from 'antd';
import DateRange from '../DateRange';
import dayjs from 'dayjs';
import { capitalize } from 'lodash';
import { useState } from 'react';

import {
  ShoppingCartOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  LoadingOutlined,
  CloseCircleOutlined,
  SearchOutlined,
  MoreOutlined,
  ReloadOutlined,
  EyeOutlined,
  EditOutlined,
} from '@ant-design/icons';
import { useOrders } from '@/hooks/queries/useOrderQueries';
import { useOrderMutations } from '@/hooks/mutations/useOrderMutations';
import OrderStats from '@/components/stats/OrderStats';
import DataTable from '@/components/table/DataTable';
import PageHeader from '@/components/common/PageHeader';
import OrderDetailModal from '@/components/order/OrderDetailModal';

const { Text } = Typography;
const { Search } = Input;
const { Option } = Select;

const OrderTable = ({ dateRange, setDateRange }) => {
  const [searchText, setSearchText] = useState('');
  const [isOrderDetailsVisible, setIsOrderDetailsVisible] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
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
  const { data, isLoading, refetch } = useOrders(filters);
  const updateStatusMutation = useOrderMutations();
  const tableData = data?.orders || [];

  const handleStatusUpdate = (orderId, orderStatus) => {
    updateStatusMutation.mutate({ orderId, orderStatus });
  };

  const handlePaginationChange = ({ page, limit }) => {
    setFilters((prev) => ({
      ...prev,
      page,
      limit,
    }));
  };

  const filteredData =
    tableData?.filter((order) => {
      const matchesSearch =
        searchText === '' ||
        order.orderId.toLowerCase().includes(searchText.toLowerCase()) ||
        order.customerName?.toLowerCase().includes(searchText.toLowerCase()) ||
        order.userId?.email?.toLowerCase().includes(searchText.toLowerCase());

      return matchesSearch;
    }) || [];

  const stats = data?.statistics;

  const orderStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

  const columns = [
    {
      title: 'Products',
      key: 'products',
      width: 280,
      fixed: 'left',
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
      title: 'Order ID',
      dataIndex: 'orderIdSeq',
      key: 'orderId',
      width: 120,
      fixed: 'left',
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
          {/* <Text className="text-gray-500 text-sm block truncate">{record.userId?.email}</Text> */}
          <Text className="text-gray-500 text-xs">{record.userId?.phoneNumber}</Text>
        </div>
      ),
    },
    {
      title: 'Amount',
      key: 'amount',
      width: 150,
      render: (_, record) => <Text className="block">₹{record.totalAmount?.toFixed(2)}</Text>,
    },
    {
      title: 'Payment',
      key: 'payment',
      width: 150,
      render: (_, record) => (
        <div className="flex items-center gap-1">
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
            className="capitalize"
          >
            {record?.payment?.paymentStatus}
          </Tag>{' '}
          <Text className="uppercase">{record?.payment?.paymentMethod}</Text>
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
        </div>
      ),
    },
    // {
    //   title: 'Delivery Address',
    //   key: 'address',
    //   width: 200,
    //   render: (_, record) => (
    //     <div className="space-y-1">
    //       <div className="flex items-start gap-1">
    //         <EnvironmentOutlined className="text-gray-500 mt-1" size={12} />
    //         <Address address={record.address} />
    //       </div>
    //     </div>
    //   ),
    // },
    {
      title: 'Actions',
      key: 'actions',
      width: 100,
      align: 'center',
      fixed: 'right',
      render: (_, record) => (
        <Space direction="vertical" size="small" className="w-full">
          <Space size="small">
            <Button
              icon={<EyeOutlined />}
              onClick={() => {
                setSelectedOrder(record);
                setIsOrderDetailsVisible(true);
              }}
              size="small"
            />
            <Dropdown
              overlay={
                <Menu>
                  {/* <Menu.Item key="print" icon={<PrinterOutlined />}>
                    Print Invoice
                  </Menu.Item> */}
                  {/* <Menu.Item key="email" icon={<MailOutlined />}>
                    Email Customer
                  </Menu.Item> */}
                  {/* <Menu.Divider /> */}
                  <Menu.SubMenu key="status" title="Update Status" icon={<EditOutlined />}>
                    {orderStatuses.map((status) => (
                      <Menu.Item key={`status-${status}`} onClick={() => handleStatusUpdate(record._id, status)}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </Menu.Item>
                    ))}
                  </Menu.SubMenu>
                  {/* {record.orderStatus !== 'cancelled' && (
                    <Menu.Item key="cancel" className="text-red-600">
                      Cancel Order
                    </Menu.Item>
                  )} */}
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
    <div className="w-full space-y-4">
      <PageHeader
        title="Order Management"
        subtitle="View and manage all customer orders"
        actions={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={refetch} loading={isLoading}>
              Refresh
            </Button>
            {/* <Button type="primary" icon={<DownloadOutlined />}>
              Export
            </Button> */}
          </Space>
        }
      />
      <OrderStats stats={stats} />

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
      </Row>
      <DataTable
        columns={columns}
        tableData={filteredData}
        rowKey="_id"
        loading={isLoading}
        pagination={data?.pagination}
        onPaginationChange={handlePaginationChange}
        size="small"
      />
      {selectedOrder && (
        <OrderDetailModal
          isModalOpen={isOrderDetailsVisible}
          setIsModalOpen={setIsOrderDetailsVisible}
          orderData={selectedOrder}
        />
      )}
    </div>
  );
};

export default OrderTable;
