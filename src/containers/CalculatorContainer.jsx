import { Table, Tag, Button, Space, message } from 'antd';
import { EyeOutlined, ReloadOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import DataTable from '@/components/table/DataTable';
import PageHeader from '@/components/common/PageHeader';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';
import { useMutate } from '@/hooks/useMutate';

const CalculatorLeadsTable = () => {
  const { data, isLoading: loading, refetch } = useDataFetch(ENDPOINTS.CALCULATOR.ALL_CALCULATOR_LEADS);
  const {} = useMutate('PUT', {
    onSuccess: () => {
      refetch();
      message.success('Calculator Lead Updated');
    },
  });

  const columns = [
    {
      title: 'Customer',
      dataIndex: ['user', 'name'],
      key: 'name',
      fixed: 'left',
      render: (_, record) => (
        <div>
          <p className="font-medium">{record.user?.name}</p>
          <p className="text-xs text-gray-500">{record.user?.phone}</p>
        </div>
      ),
    },
    {
      title: 'BHK',
      key: 'bhk',
      render: (_, record) => (
        <span>
          {record.bhkType} BHK
          {record.bhkSize && <span className="text-xs text-gray-500 ml-1">({record.bhkSize})</span>}
        </span>
      ),
    },
    {
      title: 'Kitchen',
      key: 'kitchen',
      render: (_, record) =>
        record.kitchen?.layout ? (
          <div>
            <p className="capitalize">{record.kitchen.layout.replace('_', ' ')}</p>
            <p className="text-xs text-gray-500">
              {record.kitchen.measurements?.a}ft × {record.kitchen.measurements?.b}ft
            </p>
          </div>
        ) : (
          '-'
        ),
    },
    {
      title: 'Package',
      dataIndex: 'homePackage',
      key: 'package',
      render: (pkg) => <Tag color={pkg === 'PREMIUM' ? 'gold' : 'blue'}>{pkg}</Tag>,
    },
    {
      title: 'City',
      dataIndex: ['user', 'city'],
      key: 'city',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const colorMap = {
          NEW: 'blue',
          CONTACTED: 'orange',
          QUALIFIED: 'green',
          CLOSED: 'red',
        };

        return <Tag color={colorMap[status]}>{status}</Tag>;
      },
    },
    {
      title: 'Paymemt',
      dataIndex: 'payment',
      key: 'payment',
      render: (payment) => (
        <Tag color={payment?.paymentStatus ? 'green' : 'blue'}>
          {payment?.paymentStatus === 'paid' ? 'Paid' : 'Unpaid'}
        </Tag>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'payment',
      key: 'amount',
      render: (payment) => `${payment?.amount ? payment.amount : 0}`,
    },
    {
      title: 'Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => new Date(date).toLocaleDateString(),
    },

    // {
    //   title: 'Action',
    //   key: 'action',
    //   render: (_, record) => (
    //     <Button type="link" icon={<EyeOutlined />} onClick={() => console.log('View lead', record._id)}></Button>
    //   ),
    // },
  ];

  return (
    <div className="bg-white rounded-xl  shadow-sm">
      <PageHeader
        title="Calculator Leads"
        subtitle="Manage your Calculator Leads"
        actions={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={() => refetch()}>
              Refresh
            </Button>
          </Space>
        }
      />
      <DataTable
        rowKey="_id"
        columns={columns}
        tableData={data}
        loading={loading}
        pagination={{ pageSize: 10 }}
        isScroll={true}
      />
    </div>
  );
};

export default CalculatorLeadsTable;
