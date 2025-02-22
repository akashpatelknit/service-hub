import { Button, Card, Flex, Space, Table, Tag } from 'antd';
import DateRange from '../DateRange';
import dayjs from 'dayjs';
import { capitalize } from 'lodash';
import { useNavigate } from 'react-router-dom';

import { EyeOutlined } from '@ant-design/icons';

const OrderTable = ({ tableData, dateRange, setDateRange, loading }) => {
  const navigate = useNavigate();
  const columns = [
    {
      title: 'Products',
      dataIndex: 'products',
      key: 'products',
      render: (products) => (
        <Flex vertical gap={3}>
          {products.map((product) => (
            <div key={product._id}>
              {product.productName} x {product.quantity} - ₹{product.price.toFixed(2)}
            </div>
          ))}
        </Flex>
      ),
    },
    {
      title: 'User',
      dataIndex: 'userDetails',
      key: 'userDetails',
      render: (userDetails) => (
        <Flex vertical gap={3}>
          <div>
            {userDetails?.firstName} {userDetails?.lastName}
          </div>
          <Tag className="w-fit" color="cyan">
            {capitalize(userDetails?.role)}
          </Tag>
        </Flex>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      render: (amount) => `₹${amount.toFixed(2)}`,
    },
    {
      title: 'Status',
      dataIndex: 'orderStatus',
      key: 'orderStatus',
      render: (status) => {
        const colors = {
          pending: 'orange',
          confirmed: 'blue',
          shipped: 'purple',
          delivered: 'green',
          cancelled: 'red',
        };
        return <Tag color={colors[status]}>{capitalize(status)}</Tag>;
      },
    },
    {
      title: 'Payment',
      dataIndex: ['payment', 'paymentStatus'],
      key: 'paymentStatus',
      render: (status) => {
        const colors = {
          pending: 'orange',
          paid: 'green',
          failed: 'red',
          refunded: 'blue',
        };
        return <Tag color={colors[status]}>{capitalize(status)}</Tag>;
      },
    },
    {
      title: 'Method',
      dataIndex: ['payment', 'paymentMethod'],
      key: 'paymentMethod',
      render: (method) => capitalize(method),
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
      width: 200,
      render: (address) => `${address?.street}, ${address?.city}, ${address?.state}, ${address?.pincode}`,
    },
    {
      title: 'Date',
      dataIndex: ['timestamps', 'orderPlacedAt'],
      key: 'orderPlacedAt',
      width: 120,
      render: (date) => dayjs(date).format('DD MMM YYYY, hh:mm A'),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space size="middle">
          <Button size="small" onClick={() => navigate(`/order/${record._id}`)} icon={<EyeOutlined />} />
        </Space>
      ),
    },
  ];

  return (
    <Card
      title="Orders"
      extra={
        <Space size="middle">
          <DateRange dateRange={dateRange} setDateRange={setDateRange} />
        </Space>
      }
      styles={{ body: { padding: 0 }, header: { padding: 16 } }}
      style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
    >
      <Table columns={columns} dataSource={tableData} rowKey="_id" loading={loading} bordered />
    </Card>
  );
};

export default OrderTable;
