import React, { useEffect, useState } from 'react';
import { Table, Button, Space, Card, Flex, Input, Tag, Tooltip } from 'antd';
import { EditOutlined, EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

import {
  DateColumn,
  AddressColumn,
  ProfileImageColumn,
  StatusColumn,
  VendorNameColumn,
} from '../../../../../components/common/Columns';
import dayjs from 'dayjs';

import DateRange from '../../../../../components/DateRange';
import StatusTag from '../../../../../components/StatusTag';
import { useVendorStore } from '../../store';
import { fetchKycs } from '../../apis';
import { useAllKYCs } from '../../../../../hooks/queries/useKycQueries';

const VendorKYCList = () => {
  const navigate = useNavigate();
  // const { loading, setLoading, kycs, setKycs, setSelectedVendorForAddKyc } = useVendorStore();

  const { data, isLoading } = useAllKYCs();
  const kycs = data?.kycApplications || [];

  console.log('data', data);
  // const [data, setData] = useState([]);
  // const [tableData, setTableData] = useState([]);
  // const [search, setSearch] = useState('');
  const [dateRange, setDateRange] = useState([dayjs().subtract(31, 'day').startOf('day'), dayjs().endOf('day')]);

  // useEffect(() => {
  //   if (search.length > 0) {
  //     const filteredData = data.filter((item) => {
  //       return item.firstName.toLowerCase().includes(search.toLowerCase());
  //     });
  //     setTableData(filteredData);
  //   } else {
  //     fetchKycs(dateRange[0], dateRange[1], setKycs, setLoading);
  //   }
  // }, [search, dateRange]);

  const kycColumns = [
    {
      title: 'Vendor',
      key: 'vendor',
      dataIndex: 'vendor',
      render: (vendor) => (
        <div>
          <div>
            {vendor?.firstName} {vendor?.lastName}
          </div>
          <div style={{ fontSize: 12, color: '#888' }}>{vendor?.email}</div>
        </div>
      ),
    },
    {
      title: 'Phone',
      key: 'phoneNumber',
      dataIndex: 'phoneNumber',
    },
    {
      title: 'Primary Document',
      key: 'primaryDocument',
      dataIndex: ['primaryDocument', 'type'],
      render: (docType, record) => (
        <Tooltip title={record.primaryDocument?.number}>
          <Tag color="blue">{docType?.toUpperCase()}</Tag>
        </Tooltip>
      ),
    },
    {
      title: 'KYC Status',
      key: 'kycStatus',
      dataIndex: 'kycStatus',
      render: (status) => {
        const statusColor = {
          incomplete: 'default',
          pending: 'orange',
          approved: 'green',
          rejected: 'red',
          expired: 'volcano',
          under_review: 'purple',
        };
        return <Tag color={statusColor[status]}>{status.replace('_', ' ').toUpperCase()}</Tag>;
      },
    },
    {
      title: 'Payment Verified',
      key: 'isKYCPaymentVerified',
      dataIndex: 'isKYCPaymentVerified',
      render: (paid) => <Tag color={paid ? 'green' : 'red'}>{paid ? 'Yes' : 'No'}</Tag>,
    },
    {
      title: 'Verified',
      key: 'isKYCVerified',
      dataIndex: 'isKYCVerified',
      render: (verified) => <Tag color={verified ? 'green' : 'orange'}>{verified ? 'Yes' : 'No'}</Tag>,
    },
    {
      title: 'Risk Level',
      key: 'riskLevel',
      dataIndex: 'riskLevel',
      render: (risk) => {
        const colorMap = {
          low: 'green',
          medium: 'orange',
          high: 'red',
        };
        return <Tag color={colorMap[risk]}>{risk.toUpperCase()}</Tag>;
      },
    },
    {
      title: 'Submitted At',
      key: 'submittedAt',
      dataIndex: 'submittedAt',
      render: (date) => dayjs(date).format('DD MMM YYYY, HH:mm'),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <div style={{ display: 'flex', gap: 8 }}>
          <Button onClick={() => navigate(`/kyc/${record?._id}`)} shape="square" size="small" icon={<EyeOutlined />} />
        </div>
      ),
    },
  ];

  return (
    <Card
      title="KYC Requests"
      extra={
        <Flex align="center" gap={8}>
          <Input placeholder="Search Vendor" style={{ width: '250px' }} onChange={(e) => setSearch(e.target.value)} />
          <DateRange dateRange={dateRange} setDateRange={setDateRange} />
        </Flex>
      }
      styles={{ body: { padding: 0 }, header: { padding: 16 } }}
      style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
    >
      <Table columns={kycColumns} bordered size="small" loading={isLoading} dataSource={kycs} />
    </Card>
  );
};

export default VendorKYCList;
