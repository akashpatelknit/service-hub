import { useState } from 'react';
import { capitalize } from 'lodash';
import { useNavigate } from 'react-router-dom';
import { message, Typography, Tag, Switch, Space, Button, Avatar, Badge } from 'antd';
import { EditOutlined, AppstoreOutlined, StarFilled, StarOutlined, EyeOutlined } from '@ant-design/icons';

import DeleteWithConfirmation from '@/components/DeleteWithConfirmation';
import useModalHandler from '@/hooks/useModal';
import { useUpdateCategory } from '@/hooks/mutations/useCategoryMutation';
import { useMutate } from '@/hooks/useMutate';
import { ENDPOINTS } from '@/apis/endpoints';

const { Text } = Typography;

const useCategoryContainer = (refetch, categoryType) => {
  const navigate = useNavigate();
  const [isOpen, toggleModal] = useModalHandler();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('service');

  const { mutateAsync: updateCategory, isPending: isUpdating, reset } = useUpdateCategory(selectedCategory?._id);
  const { mutateAsync: deleteCategory } = useMutate('DELETE', {
    invalidateAndRefetch: ['categories'],
    onSuccess: () => {
      refetch();
      message.success('Category deleted successfully');
    },
  });

  // Get type-specific styling
  const getTypeColor = (type) =>
    ({
      service: 'blue',
      product: 'green',
    })[type] || 'default';

  // Handle status toggle
  const handleStatusToggle = async (category, newStatus) => {
    setSelectedCategory(category);
    try {
      await updateCategory({
        categoryData: { isActive: newStatus },
        categoryId: category._id,
      });
      refetch();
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
      refetch();
    } catch (error) {
      message.error('Failed to update featured status');
    }
  };

  // Handle category deletion
  const handleDelete = async (categoryId) => {
    await deleteCategory({
      endpoint: ENDPOINTS.CATEGORIES.DELETE_CATEGORY(categoryId),
    });
  };

  // Handle edit modal
  const handleEdit = (category) => {
    setSelectedCategory(category);
    toggleModal();
  };

  // Column definitions
  const columns = [
    {
      title: 'Category',
      key: 'category',
      width: 450,
      render: (_, record) => (
        <div className="flex items-center gap-3 max-w-3xl">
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
                className={`${categoryType === 'category' ? 'text-[#1976D2] font-semibold cursor-pointer hover:underline truncate' : 'text-gray-800 font-medium truncate'}`}
                onClick={() => {
                  if (categoryType === 'category') {
                    navigate(`/categories/${record._id}`);
                  }
                }}
              >
                {record.name}
              </Text>
              {record.isFeatured && (
                <Tag color="gold" className="text-xs">
                  Featured
                </Tag>
              )}
            </div>
            {/* <Text className="text-gray-600 text-sm block">{record.description || 'No description available'}</Text> */}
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
        <div className="flex items-center">
          <Tag color={getTypeColor(record.type)}>{capitalize(record.type)}</Tag>
          <Tag>Level {record.level}</Tag>
          {record.hasChildren && <div className="text-xs text-purple-600">Has subcategories</div>}
        </div>
      ),
    },
    {
      title: 'Sort Order',
      key: 'sortOrder',
      dataIndex: 'sortOrder',
      width: 150,
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 150,
      render: (value, record) => (
        <Switch
          checked={value}
          disabled={isUpdating}
          onChange={(checked) => {
            record.isActive = checked;
            handleStatusToggle(record, checked);
          }}
          checkedChildren="Active"
          unCheckedChildren="Inactive"
        />
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 150,
      render: (_, record) => (
        <Space direction="vertical" size="small" className="w-full">
          <Space size="small">
            {categoryType === 'category' && (
              <Button
                size="small"
                onClick={() => navigate(`/categories/${record._id}`)}
                icon={<EyeOutlined />}
                className="text-green-600"
              />
            )}
            <Button
              size="small"
              onClick={() => handleEdit(record)}
              icon={<EditOutlined />}
              className="text-green-600"
            />
            <DeleteWithConfirmation onConfirm={() => handleDelete(record._id)} />
            <Button
              size="small"
              onClick={() => handleFeaturedToggle(record)}
              icon={record.isFeatured ? <StarFilled /> : <StarOutlined />}
              className="text-green-600"
            />
          </Space>
        </Space>
      ),
    },
  ];
  const getStatistics = (categories) => ({
    total: categories.length,
    active: categories.filter((cat) => cat.isActive).length,
    inactive: categories.filter((cat) => !cat.isActive).length,
    service: categories.filter((cat) => cat.type === 'service').length,
    product: categories.filter((cat) => cat.type === 'product').length,
  });

  return {
    // State
    isOpen,
    toggleModal,
    selectedCategory,
    setSelectedCategory,
    searchText,
    statusFilter,
    typeFilter,
    isUpdating,
    columns,
    getStatistics,
  };
};

export default useCategoryContainer;
