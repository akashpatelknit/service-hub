import { Card, Space, Table, Tag, Typography } from 'antd';
import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import DateRange from '../DateRange';
import { capitalize } from 'lodash';

const { Text } = Typography;

const ServiceBookingTable = ({ tableData, loading, dateRange, setDateRange }) => {
  const [bookings, setBookings] = useState([]);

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

  return (
    <Card
      title="Service Bookings"
      extra={
        <Space size="middle">
          <DateRange dateRange={dateRange} setDateRange={setDateRange} />
        </Space>
      }
      styles={{
        body: {
          padding: 0,
        },
        header: {
          padding: 16,
        },
      }}
      style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
    >
      <Table
        columns={columns}
        dataSource={tableData}
        rowKey="_id"
        loading={loading}
        bordered
        pagination={tableData?.length > 10}
      />
    </Card>
  );
};

export default ServiceBookingTable;
