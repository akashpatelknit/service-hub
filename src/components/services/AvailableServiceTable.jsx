import { Button, Card, Flex, Input, message, Space, Switch, Table, Tag } from 'antd';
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
import CategoryTagList from '../CategoryTagList';
import { useUpdateServiceTemplate } from '../../hooks/mutations/useServiceTemplateMutations';

const AvailableServiceTable = ({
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
  const { mutateAsync: updateService, isPending: isUpdating } = useUpdateServiceTemplate();

  const columns = [
    {
      title: 'Title',
      key: 'title',
      dataIndex: 'title',
    },
    {
      title: 'Category',
      key: 'category',
      render: (_, record) => <CategoryTagList record={record} />,
    },
    {
      title: 'Base Price',
      key: 'basePrice',
      render: (record) => `₹ ${record.pricingGuidelines?.basePrice || 0}`,
    },
    {
      title: 'Price Type',
      key: 'priceType',
      dataIndex: ['pricingGuidelines', 'priceType'],
      render: (value) => <Tag>{value}</Tag>,
    },
    {
      title: 'Duration',
      key: 'estimatedDuration',
      render: (record) => {
        const duration = record.estimatedDuration;
        return duration?.min && duration?.max ? `${duration.min}-${duration.max} ${duration.unit}` : '--';
      },
    },
    {
      title: 'Brands',
      key: 'supportedBrands',
      render: (record) =>
        record.supportedBrands?.length > 0
          ? record.supportedBrands.map((brand, index) => (
              <Tag key={index} color={brand.isActive ? 'green' : 'red'}>
                {brand.name}
              </Tag>
            ))
          : '—',
    },
    {
      title: 'Tags',
      key: 'tags',
      render: (record) => (record.tags?.length > 0 ? record.tags.map((tag, i) => <Tag key={i}>{tag}</Tag>) : '—'),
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
      title: 'Created At',
      key: 'createdAt',
      dataIndex: 'createdAt',
      render: (value) => new Date(value).toLocaleDateString(),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Flex gap={8}>
          <Button size="small" onClick={() => navigate(`/services/available/${record._id}`)} icon={<EyeOutlined />} />
          <Button
            size="small"
            onClick={() => navigate(`/service-template/edit?id=${record._id}`)}
            icon={<EditOutlined />}
          />
          <DeleteWithConfirmation
            title="service template"
            onConfirm={() => deleteService(record._id).then(() => handleFetchServices())}
          />
        </Flex>
      ),
      width: '10%',
    },
  ];

  const filteredData = tableData;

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
              <Button type="primary" icon={<TiPlusOutline />} onClick={() => navigate('/service-template/add')}>
                Add Service Template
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
          size="small"
        />
      </Card>
    </div>
  );
};

export default AvailableServiceTable;
