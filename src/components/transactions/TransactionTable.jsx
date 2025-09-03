import { Card, Select, Space, Table, Tag } from 'antd';
import dayjs from 'dayjs';
import { capitalize } from 'lodash';
import DateRange from '../DateRange';
import { useMemo, useState } from 'react';

const TransactionsTable = ({ tableData, dateRange, setDateRange, loading }) => {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [status, setStatus] = useState('');
  const [purpose, setPurpose] = useState('');
  const columns = [
    // {
    //   title: 'User',
    //   dataIndex: 'relatedEntity',
    //   key: 'userId',
    //   render: ({ entityId }) => `${entityId?.firstName} ${entityId?.lastName}`,
    // },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount) => `₹ ${amount}`,
    },
    {
      title: 'Method',
      dataIndex: 'paymentMethod',
      key: 'paymentMethod',
      render: (method) => capitalize(method),
    },
    {
      title: 'Razorpay ID',
      dataIndex: 'paymentDetails',
      key: 'paymentDetails',
      render: ({ gateway }) => `${gateway?.orderId ?? '-'}`,
    },
    {
      title: 'Purpose',
      dataIndex: 'transactionFor',
      key: 'transactionFor',
      render: (purpose) => capitalize(purpose?.split('_').join(' ')),
    },
    {
      title: 'Type',
      dataIndex: 'transactionType',
      key: 'transactionType',
      render: (type) => <Tag color={type === 'credit' ? 'green' : 'red'}>{capitalize(type)}</Tag>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = status === 'success' ? 'green' : status === 'pending' ? 'orange' : 'red';
        return <Tag color={color}>{capitalize(status)}</Tag>;
      },
    },
    {
      title: 'Date',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => dayjs(date).format('DD MMM YYYY, hh:mm A'),
      // width: 120,
    },
  ];

  const filteredData = useMemo(() => {
    let data = tableData;
    if (search.length > 0) {
      data = data.filter((item) => {
        return (
          item.userDetails.firstName.toLowerCase().includes(search.toLowerCase()) ||
          item.userDetails.lastName.toLowerCase().includes(search.toLowerCase()) ||
          item.razorpayPaymentId.toLowerCase().includes(search.toLowerCase()) ||
          item.transactionFor.toLowerCase().includes(search.toLowerCase())
        );
      });
    }
    if (type) {
      data = data.filter((item) => item.transactionType === type);
    }
    if (status) {
      data = data.filter((item) => item.status === status);
    }

    return data;
  }, [tableData, search, type, status]);

  return (
    <Card
      title="Transactions"
      extra={
        <Space size="middle">
          <Select
            placeholder="Select Status"
            style={{ width: 120 }}
            allowClear
            onChange={(value) => setStatus(value)}
            options={[
              { label: 'All', value: 'all' },
              { label: 'Success', value: 'success' },
              { label: 'Failed', value: 'failed' },
              { label: 'Pending', value: 'pending' },
            ]}
          />

          <Select
            placeholder="Select Type"
            style={{ width: 150 }}
            allowClear
            onChange={(value) => setType(value)}
            options={[
              { label: 'All', value: 'all' },
              { label: 'Credit', value: 'credit' },
              { label: 'Debit', value: 'debit' },
            ]}
          />

          <DateRange dateRange={dateRange} setDateRange={setDateRange} />
        </Space>
      }
      styles={{ body: { padding: 0 }, header: { padding: 16 } }}
      style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
    >
      <Table columns={columns} dataSource={filteredData} rowKey="_id" loading={loading} bordered />
    </Card>
  );
};

export default TransactionsTable;
