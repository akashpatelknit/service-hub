import { Button, Card, Flex, Input, message, Space, Switch, Table, Tag } from 'antd';
import { useState } from 'react';
import { TiPlusOutline } from 'react-icons/ti';
import { useNavigate } from 'react-router-dom';
import { capitalize } from 'lodash';

import DateRange from '../DateRange';
import DeleteWithConfirmation from '../DeleteWithConfirmation';
import { formatAddress } from '../../utils/helpers/formateAddress';

import { EditOutlined, EyeOutlined, SearchOutlined } from '@ant-design/icons';

import { useDeleteVendorService, useUpdateVendorService } from '../../hooks/mutations/useServiceMutations';

const ServiceTable = ({
  tableData = [],
  dateRange,
  setDateRange,
  loading,
  isAddServiceAcess = true,
  title = 'Service List',
}) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const { mutateAsync: deleteService } = useDeleteVendorService();

  const { mutateAsync: updateService, isPending: isUpdating } = useUpdateVendorService();

  const columns = [
    {
      title: 'Service',
      key: 'serviceTemplate',
      dataIndex: 'serviceTemplate',
      render: (value) => <div>{value?.title}</div>,
    },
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
      title: 'Radius',
      dataIndex: 'serviceRadius',
      render: (value) => `${value} km`,
    },
    {
      title: 'Price',
      key: 'price',
      dataIndex: 'pricing',
      render: (value) => `₹ ${value.basePrice}`,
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
      title: 'Active',
      key: 'isActive',
      dataIndex: 'isActive',
      render: (value, record) => (
        <Switch
          defaultChecked={value}
          disabled={isUpdating}
          onChange={(checked) =>
            updateService({ serviceData: { isActive: checked }, id: record._id }).then(() =>
              message.success('Status updated successfully')
            )
          }
        />
      ),
    },
    {
      title: 'Blocked',
      key: 'isBlocked',
      dataIndex: 'isBlocked',
      render: (value, record) => (
        <Switch
          defaultChecked={value}
          disabled={isUpdating}
          onChange={(checked) =>
            updateService({ serviceData: { isBlocked: checked }, id: record._id }).then(() =>
              message.success('Status updated successfully')
            )
          }
        />
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Flex gap={8}>
          <Button size="small" onClick={() => navigate(`/services/${record._id}`)} icon={<EyeOutlined />} />
          {/* <Button size="small" onClick={() => navigate(`/service/edit/${record._id}`)} icon={<EditOutlined />} /> */}
          <DeleteWithConfirmation
            title="product"
            onConfirm={() => deleteService(record?._id).then(() => message.success('Service deleted successfully'))}
          />
        </Flex>
      ),
      width: '10%',
    },
  ];

  console.log('tableData', tableData);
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
          dataSource={tableData}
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
