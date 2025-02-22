import React, { useEffect, useState } from 'react';
import { Avatar, Card, Table, Tag } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { useParams } from 'react-router-dom';
import { fetchOrderById } from '../apis';

const OrderDetail = () => {
  const params = useParams();
  const [loading, setLoading] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const fetchOrderDetails = async () => {
    setLoading(true);
    fetchOrderById(params?.id, setOrderDetails).finally(() => setLoading(false));
  };
  useEffect(() => {
    fetchOrderDetails();
  }, [params?.id]);

  const columns = [
    {
      title: 'Product Name',
      dataIndex: 'productName',
      key: 'name',
      render: (text, record) => (
        <div className="flex items-center gap-3">
          <Avatar src={record?.image} alt={text} />
          <span>{text}</span>
        </div>
      ),
    },
    {
      title: 'Product Code',
      dataIndex: '_id',
      key: 'productCode',
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (text) => `${text}`,
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `₹ ${price}`,
    },
    {
      title: 'Action',
      key: 'action',
      render: () => <EditOutlined className="text-gray-500 cursor-pointer" />,
    },
  ];

  return (
    <Card
      styles={{ body: { padding: 0 }, header: { padding: 16 } }}
      style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
      title={
        <div className="flex items-center gap-4">
          <Avatar src={orderDetails?.userId?.image} alt={orderDetails?.userId?.firstName} />
          <div className="flex flex-col">
            <span className="text-lg font-semibold">{orderDetails?.userId?.firstName}</span>
            <span className="text-gray-500 font-normal text-sm">{orderDetails?.userId?.email}</span>
          </div>
        </div>
      }
    >
      {/* User Info */}

      {/* Order Details Header */}
      <div className="flex justify-between items-center mt-6 px-4">
        <h3 className="font-semibold">Order Details</h3>
        <h3 className="font-semibold">Order #{orderDetails?.orderId}</h3>
      </div>

      {/* Table */}
      <Table columns={columns} dataSource={orderDetails?.products} pagination={false} bordered loading={loading} />
    </Card>
  );
};

export default OrderDetail;
