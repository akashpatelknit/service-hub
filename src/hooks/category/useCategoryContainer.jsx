import { useState } from 'react';
import { capitalize } from 'lodash';
import { useNavigate } from 'react-router-dom';
import { message, Typography, Tag, Switch, Space, Button, Tooltip, Dropdown, Menu, Avatar, Badge } from 'antd';
import {
  EditOutlined,
  EyeOutlined,
  MoreOutlined,
  AppstoreOutlined,
  CheckCircleOutlined,
  ToolOutlined,
  ShoppingOutlined,
} from '@ant-design/icons';

import DeleteWithConfirmation from '@/components/DeleteWithConfirmation';
import useModalHandler from '@/hooks/useModal';
import { useUpdateCategory, useDeleteCategory } from '@/hooks/mutations/useCategoryMutation';

const { Text } = Typography;

const useCategoryContainer = () => {
  const navigate = useNavigate();
  const [isOpen, toggleModal] = useModalHandler();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('service');

  const { mutateAsync: updateCategory, isPending: isUpdating, reset } = useUpdateCategory(selectedCategory?._id);
  const { mutateAsync: deleteCategory } = useDeleteCategory();

  // Filter categories based on search and filters
  const getFilteredCategories = (categories) => {
    return categories.filter((category) => {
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
  };

  // Calculate statistics
  const getStatistics = (categories) => ({
    total: categories.length,
    active: categories.filter((cat) => cat.isActive).length,
    inactive: categories.filter((cat) => !cat.isActive).length,
    service: categories.filter((cat) => cat.type === 'service').length,
    product: categories.filter((cat) => cat.type === 'product').length,
  });

  // Get type-specific styling
  const getTypeColor = (type) =>
    ({
      service: 'blue',
      product: 'green',
    })[type] || 'default';

  const getTypeIcon = (type) =>
    ({
      service: <ToolOutlined />,
      product: <ShoppingOutlined />,
    })[type] || <AppstoreOutlined />;

  // Handle status toggle
  const handleStatusToggle = async (category, newStatus) => {
    setSelectedCategory(category);
    try {
      await updateCategory({
        categoryData: { isActive: newStatus },
        categoryId: category._id,
      });
      message.success('Status updated successfully');
    } catch (error) {
      message.error('Failed to update status');
    } finally {
      setSelectedCategory(null);
    }
  };

  // Handle featured toggle
  const handleFeaturedToggle = async (category) => {
    try {
      await updateCategory({
        categoryData: { isFeatured: !category.isFeatured },
        categoryId: category._id,
      });
      message.success('Featured status updated successfully');
    } catch (error) {
      message.error('Failed to update featured status');
    }
  };

  // Handle category deletion
  const handleDelete = async (categoryId) => {
    try {
      await deleteCategory(categoryId);
      message.success('Category deleted successfully');
    } catch (error) {
      message.error('Failed to delete category');
    }
  };

  // Handle edit modal
  const handleEdit = (category) => {
    setSelectedCategory(category);
    toggleModal();
  };

  // Handle add new category
  const handleAddNew = () => {
    setSelectedCategory(null);
    toggleModal();
  };

  // Handle modal close
  const handleModalClose = () => {
    toggleModal();
    setSelectedCategory(null);
    reset();
  };

  // Column definitions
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
          <Tag color={getTypeColor(record.type)} className="mb-1">
            {capitalize(record.type)}
          </Tag>
          <div className="text-xs text-gray-500">Level {record.level}</div>
          {record.hasChildren && <div className="text-xs text-purple-600">Has subcategories</div>}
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
            onChange={(checked) => handleStatusToggle(record, checked)}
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
            <Tooltip title="Edit Category">
              <Button
                size="small"
                onClick={() => handleEdit(record)}
                icon={<EditOutlined />}
                className="text-green-600"
              />
            </Tooltip>
            <DeleteWithConfirmation onConfirm={() => handleDelete(record._id)} />
            <Dropdown
              overlay={
                <Menu>
                  <Menu.Item key="subcategories" onClick={() => navigate(`/categories/${record._id}`)}>
                    View Subcategories
                  </Menu.Item>
                  <Menu.Divider />
                  <Menu.Item
                    key="feature"
                    className={record.isFeatured ? 'text-orange-600' : 'text-purple-600'}
                    onClick={() => handleFeaturedToggle(record)}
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

  // Stats card configurations
  const getStatsCardConfigs = (stats) => [
    {
      icon: AppstoreOutlined,
      title: 'Total Categories',
      value: stats.total,
      color: '#1976D2',
      subtitle: 'All Types',
      badge: 'Overview',
      badgeColor: 'blue',
    },
    {
      icon: CheckCircleOutlined,
      title: 'Active Categories',
      value: stats.active,
      color: '#52c41a',
      subtitle: 'Available',
      badge: 'Active',
      badgeColor: 'green',
    },
    {
      icon: ToolOutlined,
      title: 'Service Categories',
      value: stats.service,
      color: '#1890ff',
      subtitle: 'Services',
      badge: 'Service',
      badgeColor: 'blue',
    },
    {
      icon: ShoppingOutlined,
      title: 'Product Categories',
      value: stats.product,
      color: '#52c41a',
      subtitle: 'Products',
      badge: 'Product',
      badgeColor: 'green',
    },
  ];

  // Search and filter handlers
  const handleSearchChange = (value) => {
    setSearchText(value);
  };

  const handleStatusFilterChange = (value) => {
    setStatusFilter(value);
  };

  const handleTypeFilterChange = (value) => {
    setTypeFilter(value);
  };

  // Table row class name function
  const getRowClassName = (record) => {
    return `hover:bg-blue-50 transition-colors duration-200 ${!record.isActive ? 'opacity-60' : ''}`;
  };

  return {
    // State
    isOpen,
    toggleModal,
    selectedCategory,
    searchText,
    statusFilter,
    typeFilter,
    isUpdating,

    // Data processing
    getFilteredCategories,
    getStatistics,
    getStatsCardConfigs,

    // Handlers
    handleEdit,
    handleAddNew,
    handleModalClose,
    handleStatusToggle,
    handleFeaturedToggle,
    handleDelete,
    handleSearchChange,
    handleStatusFilterChange,
    handleTypeFilterChange,

    // Table configuration
    columns,
    getRowClassName,

    // Utilities
    getTypeColor,
    getTypeIcon,
    navigate,
  };
};

export default useCategoryContainer;
