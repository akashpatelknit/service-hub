import { useEffect, useState } from 'react';
import { capitalize } from 'lodash';
import { useNavigate } from 'react-router-dom';

import {
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  AppstoreOutlined,
  FilterOutlined,
  ExportOutlined,
  SearchOutlined,
  MoreOutlined,
} from '@ant-design/icons';
import {
  Table,
  Button,
  Card,
  Flex,
  Space,
  Avatar,
  Tag,
  Switch,
  message,
  Typography,
  Input,
  Select,
  Row,
  Col,
  Statistic,
  Badge,
  Tooltip,
  Dropdown,
  Menu,
} from 'antd';

import AddCategoryModal from './modules/AddCategoryModal';
import DeleteWithConfirmation from '../../../components/DeleteWithConfirmation';

import { useCategories } from '../../../hooks/queries/useCategory';
import { useDeleteCategory, useUpdateCategory } from '../../../hooks/mutations/useCategoryMutation';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

const Category = () => {
  const navigate = useNavigate();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('service');

  const { data, isLoading: loading } = useCategories({ level: 1, type: typeFilter });
  const { mutateAsync: editCategory, isPending: isUpdating, reset } = useUpdateCategory(selectedCategory?._id);
  const { mutateAsync: deleteCategory } = useDeleteCategory();
  const categories = data?.categories || [];

  // Filter categories based on search and filters
  const filteredCategories = categories.filter((category) => {
    const matchesSearch =
      category.name.toLowerCase().includes(searchText.toLowerCase()) ||
      (category.description || '').toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'active' && category.isActive) ||
      (statusFilter === 'inactive' && !category.isActive);
    const matchesType = typeFilter === 'all' || category.type === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  // Calculate statistics
  const stats = {
    total: categories.length,
    active: categories.filter((cat) => cat.isActive).length,
    inactive: categories.filter((cat) => !cat.isActive).length,
    service: categories.filter((cat) => cat.type === 'service').length,
    product: categories.filter((cat) => cat.type === 'product').length,
  };

  const columns = [
    {
      title: 'Category',
      key: 'category',
      width: 350,
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar
              src={record.image}
              shape="square"
              size={48}
              className="border-2 border-gray-200"
              icon={<AppstoreOutlined />}
            />
            {record.isFeatured && (
              <Badge status="success" className="absolute -top-1 -right-1" title="Featured Category" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Text
                className="text-[#1976D2] font-semibold cursor-pointer hover:underline truncate"
                onClick={() => navigate(`/categories/${record._id}`)}
              >
                {record.name}
              </Text>
              {record.isFeatured && (
                <Tag color="gold" className="text-xs">
                  Featured
                </Tag>
              )}
            </div>
            <Text className="text-gray-600 text-sm block truncate">
              {record.description || 'No description available'}
            </Text>
            <div className="flex items-center gap-2 mt-1">
              <Text className="text-xs text-gray-500">Slug: {record.slug}</Text>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Type & Level',
      key: 'typeLevel',
      width: 150,
      render: (_, record) => (
        <div className="space-y-1">
          <Tag color={record.type === 'service' ? 'blue' : 'green'} className="mb-1">
            {capitalize(record.type)}
          </Tag>
          <div className="text-xs text-gray-500">Level {record.level}</div>
          {record.hasChildren && <div className="text-xs text-purple-600">Has subcategories</div>}
        </div>
      ),
    },
    {
      title: 'Statistics',
      key: 'stats',
      width: 150,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Text className="text-sm">Services: {record.stats?.totalServices || 0}</Text>
          </div>
          <div className="flex items-center gap-2">
            <Text className="text-sm">Products: {record.stats?.totalProducts || 0}</Text>
          </div>
          <div className="flex items-center gap-2">
            <Text className="text-sm">Bookings: {record.stats?.totalBookings || 0}</Text>
          </div>
          <div className="text-xs text-gray-500">Order: {record.sortOrder || 0}</div>
        </div>
      ),
    },
    {
      title: 'SEO & Meta',
      key: 'seo',
      width: 200,
      render: (_, record) => (
        <div className="space-y-1">
          {record.seo?.metaTitle && (
            <Tooltip title={record.seo.metaTitle}>
              <Text className="text-xs text-gray-600 block truncate">Title: {record.seo.metaTitle}</Text>
            </Tooltip>
          )}
          {record.seo?.keywords && record.seo.keywords.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {record.seo.keywords.slice(0, 2).map((keyword, index) => (
                <Tag key={index} size="small" color="purple" className="text-xs">
                  {keyword}
                </Tag>
              ))}
              {record.seo.keywords.length > 2 && (
                <Tag size="small" className="text-xs">
                  +{record.seo.keywords.length - 2}
                </Tag>
              )}
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 120,
      render: (value, record) => (
        <div className="flex flex-col items-center gap-2">
          <Switch
            checked={value}
            disabled={isUpdating}
            loading={isUpdating && selectedCategory?._id === record._id}
            onChange={(checked) => {
              setSelectedCategory(record);
              editCategory({ categoryData: { isActive: checked }, categoryId: record._id })
                .then(() => {
                  message.success('Status updated successfully');
                  setSelectedCategory(null);
                })
                .catch(() => {
                  setSelectedCategory(null);
                });
            }}
            checkedChildren="Active"
            unCheckedChildren="Inactive"
          />
          <Badge
            status={value ? 'success' : 'error'}
            text={<Text className="text-xs">{value ? 'Live' : 'Hidden'}</Text>}
          />
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      render: (_, record) => (
        <Space direction="vertical" size="small" className="w-full">
          <Space size="small">
            {/* <Tooltip title="View Details">
              <Button
                size="small"
                icon={<EyeOutlined />}
                onClick={() => navigate(`/categories/${record._id}`)}
                className="text-blue-600"
              />
            </Tooltip> */}
            <Tooltip title="Edit Category">
              <Button
                size="small"
                onClick={() => {
                  setSelectedCategory(record);
                  setIsModalVisible(true);
                }}
                icon={<EditOutlined />}
                className="text-green-600"
              />
            </Tooltip>
            <DeleteWithConfirmation onConfirm={() => deleteCategory(record._id)} />
            <Dropdown
              overlay={
                <Menu>
                  <Menu.Item key="subcategories" onClick={() => navigate(`/categories/${record._id}`)}>
                    View Subcategories
                  </Menu.Item>
                  {/* <Menu.Item key="services" onClick={() => navigate(`/categories/${record._id}`)}>
                  View Services
                </Menu.Item> */}
                  {/* <Menu.Item key="duplicate">Duplicate Category</Menu.Item> */}
                  <Menu.Divider />
                  <Menu.Item
                    key="feature"
                    className={record.isFeatured ? 'text-orange-600' : 'text-purple-600'}
                    onClick={() => {
                      editCategory({
                        categoryData: {
                          isFeatured: !record.isFeatured,
                        },
                        categoryId: record._id,
                      })
                        .then(() => {
                          message.success('Status updated successfully');
                          setSelectedCategory(null);
                        })
                        .catch(() => {
                          setSelectedCategory(null);
                        });
                    }}
                  >
                    {record.isFeatured ? 'Remove from Featured' : 'Mark as Featured'}
                  </Menu.Item>
                </Menu>
              }
              trigger={['click']}
            >
              <Button size="small" shape="square" className="text-gray-600">
                <MoreOutlined />
              </Button>
            </Dropdown>
          </Space>
        </Space>
      ),
    },
  ];

  return (
    <div className="w-full space-y-6 min-h-screen">
      {/* Header Section */}
      <div className="flex justify-between items-start">
        <div>
          <Title level={2} className="!mb-1 !text-[#1976D2] flex items-center gap-3">
            <AppstoreOutlined style={{ fontSize: '28px' }} />
            Category Management
          </Title>
          <Text className="text-gray-600 text-base">
            Manage service and product categories with hierarchical organization
          </Text>
        </div>
        <Space>
          <Button icon={<ExportOutlined />} className="flex items-center">
            Export Categories
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            onClick={() => {
              setSelectedCategory(null);
              setIsModalVisible(true);
            }}
            className="flex items-center"
          >
            Add Category
          </Button>
        </Space>
      </div>

      {/* Statistics Cards */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Total Categories"
              value={stats.total}
              prefix={<AppstoreOutlined className="text-blue-600" />}
              valueStyle={{ color: '#1976D2' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Active Categories"
              value={stats.active}
              prefix={<Badge status="success" />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic title="Service Categories" value={stats.service} valueStyle={{ color: '#1890ff' }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic title="Product Categories" value={stats.product} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
      </Row>

      {/* Filters and Search */}
      <Card className="mb-4" style={{ borderRadius: '8px' }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={8} lg={6}>
            <Search
              placeholder="Search categories..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              prefix={<SearchOutlined />}
              allowClear
            />
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select placeholder="Status" style={{ width: '100%' }} value={statusFilter} onChange={setStatusFilter}>
              <Option value="all">All Status</Option>
              <Option value="active">Active</Option>
              <Option value="inactive">Inactive</Option>
            </Select>
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select placeholder="Type" style={{ width: '100%' }} value={typeFilter} onChange={setTypeFilter}>
              <Option value="all">All Types</Option>
              <Option value="service">Service</Option>
              <Option value="product">Product</Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6}>
            <Space>
              <Button icon={<FilterOutlined />} className="flex items-center">
                Advanced Filters
              </Button>
              <Text className="text-sm text-gray-500">
                Showing {filteredCategories.length} of {categories.length} categories
              </Text>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Categories Table */}
      <Card
        title={
          <div className="flex items-center justify-between">
            <span className="text-[#1976D2] text-[16px] font-semibold">Service Categories</span>
            <Space>
              <Badge count={filteredCategories.length} showZero color="#1976D2" />
              <Text className="text-sm text-gray-500">{loading ? 'Loading...' : 'Categories loaded'}</Text>
            </Space>
          </div>
        }
        className="hover:shadow-lg transition-shadow duration-300"
        style={{
          borderRadius: '12px',
          border: '1px solid #e0e0e0',
          overflow: 'hidden',
        }}
        styles={{
          body: { padding: 0 },
          header: { padding: '16px', borderBottom: '1px solid #f0f0f0' },
        }}
      >
        <Table
          dataSource={filteredCategories}
          columns={columns}
          rowKey="_id"
          loading={loading}
          size="middle"
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} categories`,
            pageSize: 10,
            pageSizeOptions: ['10', '20', '50', '100'],
          }}
          // scroll={{ x: 1200 }}
          className="homekrew-category-table"
          rowClassName={(record) =>
            `hover:bg-blue-50 transition-colors duration-200 ${!record.isActive ? 'opacity-60' : ''}`
          }
        />
      </Card>

      {/* Bulk Actions */}
      {/* <Card className="fixed bottom-4 right-4 shadow-lg z-50" style={{ borderRadius: '8px' }}>
        <Space>
          <Button size="small" type="primary">
            Bulk Edit
          </Button>
          <Button size="small">Export Selected</Button>
          <Button size="small" danger>
            Bulk Delete
          </Button>
        </Space>
      </Card> */}

      <AddCategoryModal
        visible={isModalVisible}
        setIsModalVisible={setIsModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          setSelectedCategory(null);
          reset();
        }}
        selectedCategory={selectedCategory}
      />
    </div>
  );
};

export default Category;
