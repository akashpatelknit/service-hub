import { Button, Card, Flex, Input, Space, Table, Tag } from 'antd';
import React, { useMemo, useState } from 'react';
import { TiPlusOutline } from 'react-icons/ti';
import { useNavigate } from 'react-router-dom';
import { CornerRightDown } from 'lucide-react';
import { capitalize } from 'lodash';

import DateRange from '../DateRange';
import DeleteWithConfirmation from '../DeleteWithConfirmation';
import { formatAddress } from '../../utils/helpers/formateAddress';

import { EditOutlined, EyeOutlined, SearchOutlined } from '@ant-design/icons';
import { deleteService } from './apis';

const ServiceTable = ({
  tableData = [],
  dateRange,
  setDateRange,
  loading,
  isAddServiceAcess = true,
  title = 'Service List',
  handleFetchServices,
}) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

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
              {record.serviceCategory?.name}
            </Tag>
            <CornerRightDown size={18} />
          </Flex>
          <Flex>
            <Tag color="green" className="w-fit">
              {record.serviceSubCategory?.name}
            </Tag>
            <CornerRightDown size={18} />
          </Flex>
          <Tag color="purple" className="w-fit">
            {record.serviceChildrenCategory?.name}
          </Tag>
        </Flex>
      ),
    },
    {
      title: 'Radius',
      dataIndex: 'radius',
      render: (value) => `${value} km`,
    },
    {
      title: 'Price',
      key: 'price',
      dataIndex: 'price',
      render: (value) => `₹ ${value}`,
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
        <Flex gap={8}>
          <Button size="small" onClick={() => navigate(`/services/${record._id}`)} icon={<EyeOutlined />} />

          <Button size="small" onClick={() => navigate(`/service/edit/${record._id}`)} icon={<EditOutlined />} />

          <DeleteWithConfirmation
            title="product"
            onConfirm={() => deleteService(record.vendor?._id, record._id).then(() => handleFetchServices())}
          />
        </Flex>
      ),
      width: '10%',
    },
  ];

  // const filteredData = useMemo(() => {
  //   return tableData?.filter((data) => {
  //     const searchValue = `${data.vendor?.firstName} ${data.vendor?.lastName} ${data.vendor?.phoneNumber}`;
  //     return (
  //       searchValue.toLowerCase().includes(search.toLowerCase()) ||
  //       data.serviceCategory?.name.toLowerCase().includes(search.toLowerCase()) ||
  //       data.serviceSubCategory?.name.toLowerCase().includes(search.toLowerCase()) ||
  //       data.serviceChildrenCategory?.name.toLowerCase().includes(search.toLowerCase())
  //     );
  //   });
  // }, [search, tableData]);

  const filteredData = [];

  return (
    <div>
      <Card
        title={title}
        extra={
          <Space size="middle">
            <Input
              placeholder="Search by vendor name, category "
              className="w-72"
              onChange={(e) => setSearch(e.target.value)}
              prefix={<SearchOutlined className="text-[#b2b2b2]" />}
            />
            <DateRange dateRange={dateRange} setDateRange={setDateRange} />
            {isAddServiceAcess && (
              <Button type="primary" icon={<TiPlusOutline />} onClick={() => navigate('/service/add')}>
                Add Service
              </Button>
            )}
          </Space>
        }
        styles={{ body: { padding: 0 }, header: { padding: 16 } }}
        className="border-[#d9d9d9] overflow-hidden"
      >
        <Table
          columns={columns}
          dataSource={filteredData}
          bordered
          loading={loading}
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
    </div>
  );
};

export default ServiceTable;
