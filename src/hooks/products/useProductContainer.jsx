import useModalHandler from '@/hooks/useModal';
import { Button, Space, Typography, Avatar, Tag, Tooltip, Dropdown, Menu, Image, Switch } from 'antd';

import {
  EditOutlined,
  EyeOutlined,
  StarOutlined,
  InboxOutlined,
  BarChartOutlined,
  EyeInvisibleOutlined,
  SendOutlined,
  CopyOutlined,
  MoreOutlined,
} from '@ant-design/icons';
import DeleteWithConfirmation from '@/components/DeleteWithConfirmation';
import { useState } from 'react';
import { useMutate } from '@/hooks/useMutate';

const { Text } = Typography;

const useProductContainer = () => {
  const [isOpen, toggleModal] = useModalHandler();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { mutate } = useMutate('DELETE', {
    invalidateKeys: 'products',
  });
  const getStatusColor = (status) => {
    const colors = {
      inStock: 'green',
      outOfStock: 'red',
      discontinued: 'default',
    };
    return colors[status] || 'default';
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
              onClick={() => {
                setSelectedProduct(record);
                toggleModal();
              }}
            />
          </Tooltip>
          <DeleteWithConfirmation
            title="product"
            onConfirm={() => mutate({ endpoint: `/product/delete/${record._id}` })}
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

  return { isOpen, toggleModal, columns, selectedProduct, setSelectedProduct };
};

export default useProductContainer;
