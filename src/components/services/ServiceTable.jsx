import { Button, Card, Flex, Space, Table, Tag } from 'antd';
import React, { useState } from 'react';
import { TiPlusOutline } from 'react-icons/ti';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { CornerRightDown } from 'lucide-react';
import { capitalize } from 'lodash';
import DateRange from '../DateRange';
import DeleteWithConfirmation from '../DeleteWithConfirmation';
import { formatAddress } from '../../utils/helpers/formateAddress';

const ServiceTable = ({ tableData, loading, fetcher, isAddServiceAcess = true, title = 'Service List' }) => {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState([
    dayjs(new Date().setHours(0, 0, 0)),
    dayjs(new Date().setHours(23, 59, 59)),
  ]);
  const columns = [
    {
      title: 'Vendor',
      key: 'vendor',
      dataIndex: 'vendor',
      render: (value) => (
        <Flex vertical gap={3}>
          <div>
            {value?.firstName} {value?.lastName}
          </div>
          <div>{value?.phoneNumber}</div>
          <div>{value?.email}</div>
        </Flex>
      ),
    },
    {
      title: 'Category',
      key: 'category',
      width: 300,
      render: (_, record) => (
        <Flex vertical gap={3}>
          <Flex>
            <Tag color="blue" className="w-fit">
              {record.category?.name}
            </Tag>
            <CornerRightDown size={18} />
          </Flex>
          <Flex>
            <Tag color="green" className="w-fit">
              {record.subCategory?.name}
            </Tag>
            <CornerRightDown size={18} />
          </Flex>
          <Tag color="purple" className="w-fit">
            {record?.name}
          </Tag>
        </Flex>
      ),
    },
    {
      title: 'Range (Km)',
      dataIndex: 'radius',
      width: 130,
    },
    {
      title: 'Price (₹)',
      key: 'price',
      dataIndex: 'price',
      width: 100,
    },
    {
      title: 'Rating',
      key: 'rating',
      dataIndex: 'averageRating',
    },
    {
      title: 'Available',
      key: 'available',
      dataIndex: 'availability',
      render: (value) => <Tag color={value ? 'green' : 'red'}>{value ? 'Yes' : 'No'}</Tag>,
    },
    {
      title: 'Status',
      key: 'status',
      dataIndex: 'status',
      render: (value) => <Tag color={value === 'pending' ? 'orange' : 'red'}>{capitalize(value)}</Tag>,
    },
    {
      title: 'Address',
      key: 'address',
      dataIndex: 'address',
      width: 250,
      render: (value) => formatAddress(value),
    },

    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Flex vertical size="small" gap={8}>
          <Button size="small" onClick={() => navigate(`/services/${record._id}`)}>
            View
          </Button>
          <Button type="primary" size="small" onClick={() => navigate(`/service/edit/${record._id}`)}>
            Edit
          </Button>
          <DeleteWithConfirmation title="product" onConfirm={() => {}} />
        </Flex>
      ),
      width: '10%',
    },
  ];

  return (
    <div>
      <Card
        title={title}
        extra={
          <Space size="middle">
            <DateRange dateRange={dateRange} setDateRange={setDateRange} />
            {isAddServiceAcess && (
              <Button type="primary" icon={<TiPlusOutline />} onClick={() => navigate('/service/add')}>
                Add Service
              </Button>
            )}
          </Space>
        }
        styles={{ body: { padding: 0 }, header: { padding: 16 } }}
        style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
      >
        <Table
          columns={columns}
          dataSource={tableData}
          bordered
          loading={loading}
          pagination={tableData?.length > 10}
        />
      </Card>
    </div>
  );
};

export default ServiceTable;
