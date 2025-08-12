import { useState } from 'react';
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
  Breadcrumb,
} from 'antd';

import {
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  AppstoreOutlined,
  FilterOutlined,
  ExportOutlined,
  SearchOutlined,
  HomeOutlined,
  ArrowLeftOutlined,
  MoreOutlined,
} from '@ant-design/icons';

import { useDashboardStore } from '../../../../store/index';
import { useNavigate, useParams } from 'react-router-dom';
import DeleteWithConfirmation from '../../../../components/DeleteWithConfirmation';
import AddSubCategoryModal from './AddSubCategoryModal';
import { useCategories, useCategoryById } from '../../../../hooks/queries/useCategory';
import { useDeleteCategory, useUpdateCategory } from '../../../../hooks/mutations/useCategoryMutation';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

const Subcategory = () => {
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const [isSubCategoryModalVisible, setIsSubCategoryModalVisible] = useState(false);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const { data, isLoading } = useCategories({ level: 2, type: 'service', parentCategory: categoryId });
  const { data: categoryData } = useCategoryById(categoryId);
  const { mutateAsync: editCategory, isPending: isUpdating } = useUpdateCategory();
  const { mutateAsync: deleteCategory } = useDeleteCategory();
  const subCategoriesData = data?.categories || [];

  // Filter subcategories based on search and filters
  const filteredSubCategories = subCategoriesData.filter((subCategory) => {
    const matchesSearch =
      subCategory.name.toLowerCase().includes(searchText.toLowerCase()) ||
      (subCategory.description || '').toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'active' && subCategory.isActive) ||
      (statusFilter === 'inactive' && !subCategory.isActive);

    return matchesSearch && matchesStatus;
  });

  // Calculate statistics
  const stats = {
    total: subCategoriesData.length,
    active: subCategoriesData.filter((cat) => cat.isActive).length,
    inactive: subCategoriesData.filter((cat) => !cat.isActive).length,
    featured: subCategoriesData.filter((cat) => cat.isFeatured).length,
  };

  const subCategoryColumns = [
    {
      title: 'Subcategory',
      key: 'subcategory',
      width: 400,
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar
              src={record.image?.url}
              shape="square"
              size={48}
              className="border-2 border-gray-200"
              icon={<AppstoreOutlined />}
            />
            {record.isFeatured && (
              <Badge status="success" className="absolute -top-1 -right-1" title="Featured Subcategory" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Text
                className="text-[#1976D2] font-semibold cursor-pointer hover:underline truncate"
                onClick={() => navigate(`/categories/${categoryId}/${record?._id}`)}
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
              <Text className="text-xs text-gray-500">Level: {record.level}</Text>
            </div>
          </div>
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
          {!record.seo?.metaTitle && !record.seo?.keywords?.length && (
            <Text className="text-xs text-gray-400">No SEO data</Text>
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
            loading={isUpdating && selectedSubCategory?._id === record._id}
            onChange={(checked) => {
              setSelectedSubCategory(record);
              editCategory({ categoryData: { isActive: checked }, categoryId: record._id })
                .then(() => {
                  message.success('Status updated successfully');
                  setSelectedSubCategory(null);
                })
                .catch(() => {
                  setSelectedSubCategory(null);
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
                onClick={() => navigate(`/categories/${categoryId}/${record?._id}`)}
                className="text-blue-600"
              />
            </Tooltip> */}
            <Tooltip title="Edit Subcategory">
              <Button
                size="small"
                onClick={() => {
                  setSelectedSubCategory(record);
                  setIsSubCategoryModalVisible(true);
                }}
                icon={<EditOutlined />}
                className="text-green-600"
              />
            </Tooltip>
            <DeleteWithConfirmation onConfirm={() => deleteCategory(record._id)} title="Subcategory" />
            <Dropdown
              overlay={
                <Menu>
                  <Menu.Item
                    key="child-categories"
                    onClick={() => navigate(`/categories/${categoryId}/${record?._id}`)}
                  >
                    View Available Services
                  </Menu.Item>
                  {/* <Menu.Item key="services">View Services</Menu.Item> */}
                  {/* <Menu.Item key="duplicate">Duplicate Subcategory</Menu.Item> */}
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
                          setSelectedSubCategory(null);
                        })
                        .catch(() => {
                          setSelectedSubCategory(null);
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
    <div className="w-full space-y-4 min-h-screen">
      {/* Breadcrumb Navigation */}
      <Breadcrumb className="mb-4">
        <Breadcrumb.Item>
          <HomeOutlined />
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <span className="cursor-pointer text-blue-600 hover:underline" onClick={() => navigate('/categories')}>
            Categories
          </span>
        </Breadcrumb.Item>
        <Breadcrumb.Item>{categoryData?.category?.name || 'Loading...'}</Breadcrumb.Item>
        <Breadcrumb.Item>Subcategories</Breadcrumb.Item>
      </Breadcrumb>

      {/* Header Section */}
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/categories')} className="flex items-center">
              Back to Categories
            </Button>
          </div>
          <Title level={2} className="!mb-1 !text-[#1976D2] flex items-center gap-3">
            <AppstoreOutlined style={{ fontSize: '28px' }} />
            Subcategory Management
          </Title>
          <div className="flex items-center gap-2">
            <Text className="text-gray-600">Managing subcategories for</Text>
            <Tag color="blue" className="px-3 py-1">
              {categoryData?.category?.name || 'Loading...'}
            </Tag>
          </div>
        </div>
        <Space>
          <Button icon={<ExportOutlined />} className="flex items-center">
            Export Subcategories
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            size="large"
            onClick={() => {
              setSelectedSubCategory(null);
              setIsSubCategoryModalVisible(true);
            }}
            className="flex items-center"
          >
            Add Subcategory
          </Button>
        </Space>
      </div>

      {/* Parent Category Info */}
      {categoryData?.category && (
        <Card className="border-l-4 border-l-blue-500" style={{ borderRadius: '8px' }}>
          <div className="flex items-center gap-4">
            <Avatar src={categoryData.category.image} size={64} shape="square" icon={<AppstoreOutlined />} />
            <div className="flex-1">
              <Title level={4} className="!mb-1">
                {categoryData.category.name}
              </Title>
              <Text className="text-gray-600">{categoryData.category.description || 'No description available'}</Text>
              <div className="flex items-center gap-2 mt-2">
                <Tag color="blue">Level {categoryData.category.level}</Tag>
                <Tag color={categoryData.category.type === 'service' ? 'blue' : 'green'}>
                  {categoryData.category.type}
                </Tag>
                {categoryData.category.isFeatured && <Tag color="gold">Featured</Tag>}
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Statistics Cards */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Total Subcategories"
              value={stats.total}
              prefix={<AppstoreOutlined className="text-blue-600" />}
              valueStyle={{ color: '#1976D2' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Active Subcategories"
              value={stats.active}
              prefix={<Badge status="success" />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Inactive Subcategories"
              value={stats.inactive}
              prefix={<Badge status="error" />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Featured Subcategories"
              value={stats.featured}
              prefix={<Badge status="warning" />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters and Search */}
      <Card className="mb-4" style={{ borderRadius: '8px' }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={8} lg={6}>
            <Search
              placeholder="Search subcategories..."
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
          <Col xs={24} sm={12} md={8} lg={6}>
            <Space>
              <Button icon={<FilterOutlined />} className="flex items-center">
                Advanced Filters
              </Button>
              <Text className="text-sm text-gray-500 whitespace-nowrap">
                Showing {filteredSubCategories.length} of {subCategoriesData.length} subcategories
              </Text>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Subcategories Table */}
      <Card
        title={
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[#1976D2] text-[16px] font-semibold">Subcategories</span>
              <Tag color="blue" bordered={false} className="px-2 py-1">
                {categoryData?.category?.name || 'Loading...'}
              </Tag>
            </div>
            <Space>
              <Badge count={filteredSubCategories.length} showZero color="#1976D2" />
              <Text className="text-sm text-gray-500">{isLoading ? 'Loading...' : 'Subcategories loaded'}</Text>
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
          dataSource={filteredSubCategories}
          columns={subCategoryColumns}
          rowKey="_id"
          loading={isLoading}
          size="middle"
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} subcategories`,
            pageSize: 10,
            pageSizeOptions: ['10', '20', '50', '100'],
          }}
          scroll={{ x: 1200 }}
          className="homekrew-subcategory-table"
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

      <AddSubCategoryModal
        visible={isSubCategoryModalVisible}
        setIsModalVisible={setIsSubCategoryModalVisible}
        onCancel={() => {
          setIsSubCategoryModalVisible(false);
          setSelectedSubCategory(null);
        }}
        selectedSubCategory={selectedSubCategory}
        parentCategory={categoryData?.category}
      />
    </div>
  );
};

export default Subcategory;
