import {
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Col,
  Flex,
  Input,
  message,
  Row,
  Space,
  Statistic,
  Switch,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { useState } from 'react';
import { TiPlusOutline } from 'react-icons/ti';
import { useNavigate } from 'react-router-dom';

import DateRange from '../DateRange';

import {
  ArrowLeftOutlined,
  EditOutlined,
  ExportOutlined,
  EyeOutlined,
  PlusOutlined,
  RightOutlined,
  SearchOutlined,
  SettingOutlined,
  TagsOutlined,
  HomeOutlined,
  AppstoreOutlined,
} from '@ant-design/icons';
import CategoryTagList from '../CategoryTagList';
import { useUpdateServiceTemplate } from '../../hooks/mutations/useServiceTemplateMutations';

const { Title, Text } = Typography;

const AvailableServiceTable = ({
  tableData = [],
  dateRange,
  setDateRange,
  loading,
  isAddServiceAcess = true,
  title = 'Available Services',
  subcategoryId,
  categoryId,
}) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const { mutateAsync: updateService, isPending: isUpdating } = useUpdateServiceTemplate();

  const category = {
    name: 'Test',
  };

  const subCategory = {
    name: 'Test Subcategory',
  };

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
      title: 'Duration',
      key: 'estimatedDuration',
      render: (record) => {
        const duration = record.estimatedDuration;
        return duration?.min && duration?.max ? `${duration.min}-${duration.max} ${duration.unit}` : '--';
      },
    },
    {
      title: 'Supported Brands',
      key: 'brands',
      width: 200,
      render: (_, record) => (
        <div className="space-y-1">
          {record.supportedBrands?.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {record.supportedBrands.slice(0, 2).map((brand, index) => (
                <Tag key={index} color={brand.isActive ? 'green' : 'red'} size="small">
                  {brand.name}
                </Tag>
              ))}
              {record.supportedBrands.length > 2 && (
                <Tooltip
                  title={record.supportedBrands
                    .slice(2)
                    .map((b) => b.name)
                    .join(', ')}
                >
                  <Tag size="small" color="default">
                    +{record.supportedBrands.length - 2} more
                  </Tag>
                </Tooltip>
              )}
            </div>
          ) : (
            <span className="text-gray-400 text-sm">No brands</span>
          )}
        </div>
      ),
    },
    {
      title: 'Tags',
      key: 'tags',
      width: 150,
      render: (_, record) => (
        <div className="space-y-1">
          {record.tags?.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {record.tags.slice(0, 2).map((tag, i) => (
                <Tag key={i} color="purple" size="small" icon={<TagsOutlined />}>
                  {tag}
                </Tag>
              ))}
              {record.tags.length > 2 && (
                <Tooltip title={record.tags.slice(2).join(', ')}>
                  <Tag size="small" color="default">
                    +{record.tags.length - 2}
                  </Tag>
                </Tooltip>
              )}
            </div>
          ) : (
            <span className="text-gray-400 text-sm">No tags</span>
          )}
        </div>
      ),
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
          {/* <DeleteWithConfirmation title="service template" onConfirm={() => deleteService(record._id)} /> */}
        </Flex>
      ),
      width: '10%',
    },
  ];

  const filteredData = tableData;

  return (
    <div className="space-y-4">
      {categoryId && subcategoryId && (
        <div>
          <Breadcrumb className="mb-4">
            <Breadcrumb.Item>
              <HomeOutlined />
            </Breadcrumb.Item>
            <Breadcrumb.Item>
              <span className="cursor-pointer text-blue-600 hover:underline" onClick={() => navigate('/categories')}>
                Categories
              </span>
            </Breadcrumb.Item>
            <Breadcrumb.Item>
              <span
                className="cursor-pointer text-blue-600 hover:underline"
                // onClick={() => navigate(`/categories/${categoryId}`)}
              >
                {category?.name || 'Category'}
              </span>
            </Breadcrumb.Item>
            <Breadcrumb.Item>{subCategory?.name || 'Subcategory'}</Breadcrumb.Item>
            <Breadcrumb.Item>Service Templates</Breadcrumb.Item>
          </Breadcrumb>
        </div>
      )}
      {/* Header Section */}
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-3 mb-2">
            {categoryId && subcategoryId && (
              <Button
                icon={<ArrowLeftOutlined />}
                onClick={() => navigate(`/categories/${categoryId}`)}
                className="flex items-center"
              >
                Back to Subcategories
              </Button>
            )}
          </div>
          <Title level={2} className="!mb-1 !text-[#1976D2] flex items-center gap-3">
            <SettingOutlined style={{ fontSize: '28px' }} />
            Service Templates
          </Title>
          {categoryId && subcategoryId && (
            <div className="flex items-center gap-2">
              <Text className="text-gray-600">Available services in</Text>
              <Tag color="blue" className="px-2 py-1">
                {category?.name || 'Loading...'}
              </Tag>
              <RightOutlined className="text-gray-400" />
              <Tag color="orange" className="px-2 py-1">
                {subCategory?.name || 'Loading...'}
              </Tag>
            </div>
          )}
        </div>
        <Space>
          <Button icon={<ExportOutlined />} className="flex items-center">
            Export Templates
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            onClick={() => navigate('/service-template/add')}
            className="flex items-center"
          >
            Add Service Template
          </Button>
        </Space>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Total Service Templates"
              value={112893}
              prefix={<SettingOutlined className="text-blue-600" />}
              valueStyle={{ color: '#1976D2' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Active Templates"
              value={112893}
              prefix={<Badge status="success" />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Inactive Templates"
              value={112893}
              prefix={<Badge status="error" />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic title="Average Price" value={112893} prefix="₹" valueStyle={{ color: '#faad14' }} />
          </Card>
        </Col>
      </Row>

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
            {/* {isAddServiceAcess && (
              <Button type="primary" icon={<TiPlusOutline />} onClick={() => navigate('/service-template/add')}>
                Add Service Template
              </Button>
            )} */}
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
