import React, { useEffect, useMemo, useState } from 'react';
import { Table, Button, Card, Flex, Input, Tag } from 'antd';
import { EditOutlined, DeleteOutlined, EyeOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

import {
  DateColumn,
  ProfileImageColumn,
  StatusColumn,
  VendorNameColumn,
} from '../../../../../components/common/Columns';

import dayjs from 'dayjs';
import DateRange from '../../../../../components/DateRange';
import StatusTag from '../../../../../components/StatusTag';
import { useVendorStore } from '../../store';
import { fetchVendors } from '../../apis';
import { formatAddress } from '../../../../services/utils/helpers';

const VendorList = () => {
  const navigate = useNavigate();
  const { vendors, setVendors, loading, setLoading, setVendorProfile } = useVendorStore();
  const [search, setSearch] = useState('');
  const [dateRange, setDateRange] = useState([dayjs().subtract(100, 'day').startOf('day'), dayjs().endOf('day')]);

  useEffect(() => {
    fetchVendors(dateRange[0], dateRange[1], setVendors, setLoading);
  }, [dateRange]);

  const filteredData = useMemo(() => {
    if (search.length > 0) {
      return vendors.filter((item) => {
        return (
          item.firstName.toLowerCase().includes(search.toLowerCase()) ||
          item.lastName.toLowerCase().includes(search.toLowerCase()) ||
          item.email.toLowerCase().includes(search.toLowerCase()) ||
          item.phoneNumber.toLowerCase().includes(search.toLowerCase())
        );
      });
    }
    return vendors;
  }, [search, vendors]);

  const vendorColumns = [
    {
      title: 'Name',
      key: 'name',
      render: (record) => (
        <div>
          <div>
            {record.firstName} {record.middleName ? record.middleName + ' ' : ''}
            {record.lastName}
          </div>
          <div style={{ fontSize: 12, color: '#888' }}>{record.email}</div>
        </div>
      ),
    },
    {
      title: 'Phone',
      key: 'phoneNumber',
      dataIndex: 'phoneNumber',
    },
    {
      title: 'Roles',
      key: 'roles',
      dataIndex: 'roles',
      render: (roles) => (
        <>
          {roles?.map((role) => (
            <Tag key={role} color="blue">
              {role.toUpperCase()}
            </Tag>
          ))}
        </>
      ),
    },
    {
      title: 'Blocked',
      key: 'isBlocked',
      dataIndex: 'isBlocked',
      render: (blocked) => <Tag color={blocked ? 'red' : 'green'}>{blocked ? 'Yes' : 'No'}</Tag>,
    },
    {
      title: 'Available',
      key: 'isAvailable',
      dataIndex: 'isAvailable',
      render: (available) => <Tag color={available ? 'green' : 'orange'}>{available ? 'Yes' : 'No'}</Tag>,
    },
    {
      title: 'Referral Code',
      key: 'referralCode',
      dataIndex: 'referralCode',
      render: (code) => code || '—',
    },
    {
      title: 'Referral Reward',
      key: 'referralReward',
      dataIndex: 'referralReward',
      render: (reward) => `₹${reward}`,
    },
    {
      title: 'Document Type',
      key: 'documentType',
      dataIndex: 'documentType',
      render: (doc) => (doc ? <Tag color="geekblue">{doc.toUpperCase()}</Tag> : '—'),
    },
    {
      title: 'Registered At',
      key: 'createdAt',
      dataIndex: 'createdAt',
      render: (date) => dayjs(date).format('DD MMM YYYY'),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <div style={{ display: 'flex', gap: 8 }}>
          <a onClick={() => {}}>View</a>
          <a onClick={() => {}}>Edit</a>
        </div>
      ),
    },
  ];

  return (
    <Card
      title="Vendor List"
      extra={
        <Flex align="center" gap={8}>
          <Input
            placeholder="Search Vendor by name, email, phone"
            style={{ width: 300 }}
            onChange={(e) => setSearch(e.target.value)}
            prefix={<SearchOutlined />}
          />
          <DateRange dateRange={dateRange} setDateRange={setDateRange} />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setVendorProfile({});
              navigate('/vendor/add');
            }}
          >
            Add Vendor
          </Button>
        </Flex>
      }
      styles={{ body: { padding: 0 }, header: { padding: 16 } }}
      style={{ borderColor: '#d9d9d9', overflow: 'hidden' }}
    >
      <Table columns={vendorColumns} bordered size="small" dataSource={filteredData} loading={loading} />
    </Card>
  );
};

export default VendorList;
