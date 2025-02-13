import React, { useEffect, useMemo, useState } from 'react';
import { Table, Button, DatePicker, Popover, Space, Card, Flex, Input, Tag } from 'antd';
import {
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  PlusOutlined,
  MoreOutlined,
  SearchOutlined,
} from '@ant-design/icons';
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
  const { vendors, setVendors, loading, setLoading, setVendorProfile, setSelectedVendorForAddKyc } = useVendorStore();
  const [tableData, setTableData] = useState([]);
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
      <Table
        columns={[
          ProfileImageColumn(),
          DateColumn(),
          VendorNameColumn(),
          {
            title: 'Service',
            dataIndex: 'services',
            key: 'service',
            render: (service) => (
              <Flex vertical gap={3}>
                {service?.map((item, index) => (
                  <Tag color="blue" className="w-fit" key={index}>
                    {item?.serviceChildrenCategory?.name}
                  </Tag>
                ))}
              </Flex>
            ),
          },
          {
            ...StatusColumn('Account Status', 'isVerified'),
            render: (isVerified) => <StatusTag status={isVerified ? 'verified' : 'unverified'} />,
          },
          {
            ...StatusColumn('KYC Status', 'kycStatus'),
            render: (kycStatus) => <StatusTag status={kycStatus} />,
          },
          {
            title: 'Address',
            dataIndex: 'addresses',
            render: (addresses) => (addresses.length > 0 ? formatAddress(addresses[0].address) : 'N/A'),
          },
          {
            title: 'Wallet',
            dataIndex: 'wallet',
            key: 'wallet',
            render: (wallet) => `${wallet ? wallet?.balance?.toFixed(2) : 'N/A'}`,
          },
          {
            title: 'Action',
            dataIndex: 'action',
            width: '8%',
            render: (_, record) => (
              <Flex gap={8} vertical>
                <Button size="small" onClick={() => navigate(`/vendor/${record._id}`)}>
                  View
                </Button>
                <Button size="small" onClick={() => navigate(`/vendor/edit/${record?._id}`)}>
                  Edit
                </Button>
                <Button size="small" danger>
                  Delete
                </Button>
                {record.kycStatus === 'incomplete' && (
                  <Button
                    size="small"
                    type="primary"
                    onClick={() => {
                      console.log('record', record);
                      setSelectedVendorForAddKyc(record);
                      navigate('/kyc/add');
                    }}
                  >
                    KYC
                  </Button>
                )}
              </Flex>
            ),
          },
        ]}
        bordered
        size="small"
        dataSource={filteredData}
        loading={loading}
      />
    </Card>
  );
};

export default VendorList;
