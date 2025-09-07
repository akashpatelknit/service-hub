import {
  Button,
  Card,
  Input,
  Space,
  Table,
  Typography,
  Avatar,
  Badge,
  Tag,
  Tooltip,
  Select,
  Row,
  Col,
  Statistic,
  Dropdown,
  Menu,
  Image,
  Switch,
} from 'antd';
import DeleteWithConfirmation from '../../components/DeleteWithConfirmation';
import { useNavigate } from 'react-router-dom';
import DateRange from '../../components/DateRange';
import { deleteProduct } from './apis';
import { useMemo, useState } from 'react';

import {
  CloudDownloadOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  SearchOutlined,
  ShoppingCartOutlined,
  StarOutlined,
  InboxOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  BarChartOutlined,
  EyeInvisibleOutlined,
  FileTextOutlined,
  SendOutlined,
  CopyOutlined,
  MoreOutlined,
} from '@ant-design/icons';
import useGetOptions from '../../utils/hooks/useGetOption';
import InputField from '../common/InputField';

const { Text } = Typography;
const { Search } = Input;
const { Option } = Select;

const ProductTable = ({ dateRange, setDateRange, tableData, handleFetchProducts, loading, setFilterOptions }) => {
  const navigate = useNavigate();
  const { productCategoryOptions } = useGetOptions();
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [publishFilter, setPublishFilter] = useState('all');

  // Filter products based on search and filters
  const filteredData = useMemo(() => {
    if (!tableData) return [];

    let filtered = tableData;

    // Search filter
    if (searchText) {
      filtered = filtered.filter((item) => {
        return (
          item?.name.toLowerCase().includes(searchText.toLowerCase()) ||
          item?.manufacturer?.name.toLowerCase().includes(searchText.toLowerCase()) ||
          item?.sku?.toLowerCase().includes(searchText.toLowerCase())
        );
      });
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((item) => {
        if (statusFilter === 'active') return item.isActive;
        if (statusFilter === 'inactive') return !item.isActive;
        if (statusFilter === 'inStock') return item.status === 'inStock';
        if (statusFilter === 'outOfStock') return item.status === 'outOfStock';
        return true;
      });
    }

    // Stock filter
    if (stockFilter !== 'all') {
      filtered = filtered.filter((item) => {
        if (stockFilter === 'low') return item.stock <= 10;
        if (stockFilter === 'medium') return item.stock > 10 && item.stock <= 50;
        if (stockFilter === 'high') return item.stock > 50;
        return true;
      });
    }

    // Publish filter
    if (publishFilter !== 'all') {
      filtered = filtered.filter((item) => item.publishStatus === publishFilter);
    }

    return filtered;
  }, [tableData, searchText, statusFilter, stockFilter, publishFilter]);

  // Calculate statistics
  const stats = {
    total: tableData?.length || 0,
    active: tableData?.filter((product) => product.isActive).length || 0,
    published: tableData?.filter((product) => product.publishStatus === 'published').length || 0,
    inStock: tableData?.filter((product) => product.status === 'inStock').length || 0,
    lowStock: tableData?.filter((product) => product.stock <= 10).length || 0,
    totalRevenue: tableData?.reduce((sum, product) => sum + product.price * product.totalSold, 0) || 0,
  };

  const getStatusColor = (status) => {
    const colors = {
      inStock: 'green',
      outOfStock: 'red',
      discontinued: 'default',
    };
    return colors[status] || 'default';
  };

  const getStatusIcon = (status) => {
    const icons = {
      inStock: <CheckCircleOutlined className="text-green-600" />,
      outOfStock: <CloseCircleOutlined className="text-red-600" />,
      discontinued: <ExclamationCircleOutlined className="text-gray-600" />,
    };
    return icons[status] || <ExclamationCircleOutlined />;
  };

  const getPublishStatusColor = (status) => {
    const colors = {
      published: 'green',
      draft: 'orange',
      archived: 'default',
    };
    return colors[status] || 'default';
  };

  const getStockLevel = (stock) => {
    if (stock <= 10) return { level: 'low', color: 'red' };
    if (stock <= 50) return { level: 'medium', color: 'orange' };
    return { level: 'high', color: 'green' };
  };

  const columns = [
    // Basic Product Info
    {
      title: 'Product',
      key: 'product',
      width: 250,
      fixed: 'left',
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <div className="relative">
            {record.productImages && record.productImages.length > 0 ? (
              <Image
                width={48}
                height={48}
                src={record.productImages[0]}
                alt={record.name}
                className="rounded-lg object-cover border border-gray-200"
                fallback="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik0xNiAxNkgzMlYzMkgxNlYxNloiIGZpbGw9IiNEOUQ5RDkiLz4KPC9zdmc+"
              />
            ) : (
              <Avatar size={48} shape="square" className="border border-gray-200" icon={<InboxOutlined />} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <Text
              className="text-[#1976D2] font-medium cursor-pointer hover:underline block truncate"
              onClick={() => navigate(`/products/${record._id}`)}
            >
              {record.name}
            </Text>
            <Text className="text-xs text-gray-500">SKU: {record.sku}</Text>
          </div>
        </div>
      ),
    },

    // Category & Brand
    {
      title: 'Category',
      key: 'category',
      width: 200,
      render: (_, record) => (
        <div className="space-y-1">
          {record.category && (
            <Tag color="blue" size="small">
              {record.category.name}
            </Tag>
          )}
          {record.manufacturer?.brand && <div className="text-xs text-gray-600">{record.manufacturer.brand}</div>}
        </div>
      ),
    },

    // Price
    {
      title: 'Price',
      key: 'price',
      width: 100,
      render: (_, record) => (
        <div>
          {record.discountPrice ? (
            <>
              <Text className="font-semibold text-green-600">₹{record.discountPrice}</Text>
              <Text delete className="text-gray-500 text-sm block">
                ₹{record.price}
              </Text>
            </>
          ) : (
            <Text className="font-semibold">₹{record.price}</Text>
          )}
        </div>
      ),
    },

    // Discount
    {
      title: 'Discount',
      key: 'discount',
      width: 80,
      render: (_, record) => (
        <>
          {record.discountPercentage && (
            <Tag color="red" size="small">
              {record.discountPercentage}% OFF
            </Tag>
          )}
        </>
      ),
    },

    // Stock
    {
      title: 'Stock',
      key: 'stock',
      width: 90,
      render: (_, record) => {
        const stockLevel = getStockLevel(record.stock);
        return (
          <div className="text-center">
            <Text className={`font-semibold text-${stockLevel.color}-600`}>{record.stock}</Text>
            <Tag color={stockLevel.color} size="small" className="mt-1">
              {stockLevel.level.toUpperCase()}
            </Tag>
          </div>
        );
      },
    },

    // Sales
    {
      title: 'Sales',
      key: 'sales',
      width: 80,
      render: (_, record) => (
        <div className="text-center">
          <BarChartOutlined className="text-blue-500 mb-1" />
          <Text className="text-sm block">{record.totalSold || 0}</Text>
        </div>
      ),
    },

    // Ratings
    {
      title: 'Rating',
      key: 'rating',
      width: 100,
      render: (_, record) => (
        <div className="text-center">
          <div className="flex items-center justify-center gap-1">
            <StarOutlined className="text-yellow-500 text-xs" />
            <Text className="text-sm">{record.averageRating || 0}</Text>
          </div>
          <Text className="text-xs text-gray-600">({record.totalRatings || 0})</Text>
        </div>
      ),
    },

    // Status
    {
      title: 'Status',
      key: 'status',
      width: 90,
      render: (_, record) => (
        <div className="space-y-1">
          <Tag color={getStatusColor(record.status)} size="small">
            {record.status?.toUpperCase()}
          </Tag>
        </div>
      ),
    },

    // Publish Status
    {
      title: 'Published',
      key: 'publishStatus',
      width: 90,
      render: (_, record) => (
        <Tag color={getPublishStatusColor(record.publishStatus)} size="small">
          {record.publishStatus?.toUpperCase()}
        </Tag>
      ),
    },

    // Visibility
    {
      title: 'Visibility',
      key: 'visibility',
      width: 90,
      render: (_, record) => (
        <div className="flex items-center justify-center">
          {record.visibility === 'public' ? (
            <EyeOutlined className="text-blue-600" />
          ) : (
            <EyeInvisibleOutlined className="text-gray-600" />
          )}
        </div>
      ),
    },

    // Active Status
    {
      title: 'Active',
      key: 'active',
      width: 80,
      render: (_, record) => (
        <div className="flex justify-center">
          <Switch size="small" checked={record.isActive} disabled />
        </div>
      ),
    },

    // Inventory Count
    {
      title: 'Inventory',
      key: 'inventory',
      width: 90,
      render: (_, record) => (
        <div className="text-center">
          {record.inventoryCount && <Text className="text-sm">{record.inventoryCount}</Text>}
        </div>
      ),
    },

    // Quick Actions
    {
      title: 'Quick Actions',
      key: 'quickActions',
      width: 120,
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="View">
            <Button
              icon={<EyeOutlined />}
              size="small"
              type="text"
              onClick={() => navigate(`/products/${record._id}`)}
            />
          </Tooltip>
          <Tooltip title="Edit">
            <Button
              icon={<EditOutlined />}
              size="small"
              type="text"
              onClick={() => navigate(`/products/edit/${record._id}`)}
            />
          </Tooltip>
          <DeleteWithConfirmation
            title="product"
            onConfirm={() => deleteProduct(record?._id).then(() => handleFetchProducts())}
            size="small"
          />
        </Space>
      ),
    },

    // More Actions
    {
      title: 'More',
      key: 'moreActions',
      width: 80,
      fixed: 'right',
      render: (_, record) => (
        <Dropdown
          overlay={
            <Menu>
              <Menu.Item key="duplicate" icon={<CopyOutlined />}>
                Duplicate
              </Menu.Item>
              <Menu.Item key="archive" icon={<InboxOutlined />}>
                Archive
              </Menu.Item>
              <Menu.Item key="publish" icon={<SendOutlined />}>
                {record.publishStatus === 'published' ? 'Unpublish' : 'Publish'}
              </Menu.Item>
              <Menu.Item
                key="visibility"
                icon={record.visibility === 'public' ? <EyeInvisibleOutlined /> : <EyeOutlined />}
              >
                Make {record.visibility === 'public' ? 'Private' : 'Public'}
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item key="analytics" icon={<BarChartOutlined />}>
                Analytics
              </Menu.Item>
              <Menu.Item key="reviews" icon={<StarOutlined />}>
                Reviews
              </Menu.Item>
            </Menu>
          }
          trigger={['click']}
          placement="bottomRight"
        >
          <Button size="small" type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  return (
    <div className="w-full space-y-6">
      {/* Statistics Cards */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Total Products"
              value={stats.total}
              prefix={<ShoppingCartOutlined className="text-blue-600" />}
              valueStyle={{ color: '#1976D2' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Active Products"
              value={stats.active}
              prefix={<CheckCircleOutlined className="text-green-600" />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Published"
              value={stats.published}
              prefix={<FileTextOutlined className="text-blue-600" />}
              valueStyle={{ color: '#1976D2' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="In Stock"
              value={stats.inStock}
              prefix={<InboxOutlined className="text-green-600" />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Low Stock"
              value={stats.lowStock}
              prefix={<ExclamationCircleOutlined className="text-red-600" />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={4}>
          <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '8px' }}>
            <Statistic
              title="Total Revenue"
              value={stats.totalRevenue}
              prefix="₹"
              precision={0}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters and Search */}
      <Card className="mb-4" style={{ borderRadius: '8px' }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={6} lg={5}>
            <Search
              placeholder="Search products..."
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
              <Option value="inStock">In Stock</Option>
              <Option value="outOfStock">Out of Stock</Option>
            </Select>
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select placeholder="Stock Level" style={{ width: '100%' }} value={stockFilter} onChange={setStockFilter}>
              <Option value="all">All Stock</Option>
              <Option value="low">Low (≤10)</Option>
              <Option value="medium">Medium (11-50)</Option>
              <Option value="high">High (>50)</Option>
            </Select>
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select
              placeholder="Publish Status"
              style={{ width: '100%' }}
              value={publishFilter}
              onChange={setPublishFilter}
            >
              <Option value="all">All Publish</Option>
              <Option value="published">Published</Option>
              <Option value="draft">Draft</Option>
              <Option value="archived">Archived</Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={6} lg={4}>
            <InputField
              fieldType="select"
              name="category"
              options={productCategoryOptions}
              className="mb-0 w-full"
              label=""
              placeholder="Select Category"
              onChange={(value) => setFilterOptions((prev) => ({ ...prev, category: value }))}
            />
          </Col>
          <Col xs={24} sm={12} md={6} lg={3}>
            <DateRange dateRange={dateRange} setDateRange={setDateRange} />
          </Col>
        </Row>
      </Card>

      {/* Products Table */}
      <Card
        title={
          <div className="flex items-center justify-between">
            <span className="text-[#1976D2] text-[16px] font-semibold">Product List</span>
            <Space>
              <Badge count={filteredData.length} showZero color="#1976D2" />
              <Button icon={<CloudDownloadOutlined />} onClick={() => navigate('/products')}>
                Export
              </Button>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => navigate('/products/add')}
                className="flex items-center"
              >
                Add Product
              </Button>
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
          columns={columns}
          dataSource={filteredData}
          rowKey="_id"
          size="middle"
          loading={loading}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} products`,
            pageSize: 10,
            pageSizeOptions: ['10', '20', '50', '100'],
          }}
          scroll={{ x: 1400 }}
          bordered={true}
          className="homekrew-product-table"
        />
      </Card>
    </div>
  );
};

export default ProductTable;
