import { Button, Card, Input, Select, Space, Table, Tag } from 'antd';

import { capitalize } from 'lodash';
import DateRange from '../DateRange';
import { useNavigate } from 'react-router-dom';
import { useMemo, useState } from 'react';

import { SearchOutlined } from '@ant-design/icons';

const BookingTable = ({ tableData, loading, dateRange, setDateRange, title = '', isShowDateFilter = true }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const columns = [
    {
      title: 'User',
      dataIndex: 'user',
      key: 'user',
      render: (user) => (
        <>
          {user?.firstName && <span>{user?.firstName} </span>}
          {user?.middleName != undefined && <span>{user?.middleName} </span>}
          {user?.lastName && <span>{user?.lastName}</span>}
          {user?.phoneNumber && <span>{user?.phoneNumber}</span>}
        </>
      ),
    },
    {
      title: 'Vendor',
      dataIndex: 'vendor',
      key: 'vendor',
      render: (user) => (
        <>
          {!user ? (
            'Not Assigned'
          ) : (
            <>
              {user?.firstName && <span>{user?.firstName} </span>}
              {user?.middleName != undefined && <span>{user?.middleName} </span>}
              {user?.lastName && <span>{user?.lastName}</span>}
              {user?.phoneNumber && <span>{user?.phoneNumber}</span>}
            </>
          )}
        </>
      ),
    },
    {
      title: 'Service',
      dataIndex: ['service', 'name'],
      key: 'service',
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'Time Slot',
      dataIndex: 'timeSlot',
      key: 'timeSlot',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const colorMap = {
          pending: 'orange',
          confirmed: 'blue',
          completed: 'green',
          canceled: 'red',
        };
        return <Tag color={colorMap[status]}>{capitalize(status)}</Tag>;
      },
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `${price.toFixed(2)}`,
      sorter: (a, b) => a.price - b.price,
    },
    {
      title: 'Payment Status',
      dataIndex: 'paymentStatus',
      key: 'paymentStatus',
      render: (paymentStatus) => {
        const colorMap = {
          unpaid: 'red',
          paid: 'green',
          refunded: 'blue',
          failed: 'volcano',
          pending: 'orange',
        };
        return <Tag color={colorMap[paymentStatus]}>{capitalize(paymentStatus)}</Tag>;
      },
    },
  ];

  const filteredData = useMemo(() => {
    if (search.length > 0) {
      return tableData.filter((item) => {
        return (
          item?.user?.firstName?.toLowerCase().includes(search?.toLowerCase()) ||
          item?.user?.lastName?.toLowerCase().includes(search?.toLowerCase()) ||
          item?.user?.email?.toLowerCase().includes(search?.toLowerCase()) ||
          item?.user?.phoneNumber?.toLowerCase().includes(search?.toLowerCase()) ||
          item?.vendor?.firstName?.toLowerCase().includes(search?.toLowerCase()) ||
          item?.vendor?.lastName?.toLowerCase().includes(search?.toLowerCase()) ||
          item?.vendor?.email?.toLowerCase().includes(search?.toLowerCase()) ||
          item?.vendor?.phoneNumber?.toLowerCase().includes(search?.toLowerCase())
        );
      });
    }
    return tableData;
  }, [search, tableData]);

  return (
    <Card
      title={title}
      extra={
        <Space size="middle">
          <Input
            placeholder="Search by name, email, phone"
            style={{ width: 300 }}
            onChange={(e) => setSearch(e.target.value)}
            prefix={<SearchOutlined className="text-[#b2b2b2]" />}
          />
          <Select placeholder="Select Status" options={[]} />
          {isShowDateFilter && <DateRange dateRange={dateRange} setDateRange={setDateRange} />}
        </Space>
      }
      styles={{ body: { padding: 0 }, header: { padding: 16 } }}
      style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
    >
      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey="_id"
        loading={loading}
        bordered
        pagination={
          filteredData.length > 10
            ? {
                style: {
                  marginRight: 16,
                },
              }
            : false
        }
      />
    </Card>
  );
};

export default BookingTable;
