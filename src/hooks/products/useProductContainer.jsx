import useModalHandler from '@/hooks/useModal';
import { Button, Space, Typography, Avatar, Tag, Tooltip, Dropdown, Menu, Image, Switch, message, Badge } from 'antd';

import {
  EditOutlined,
  EyeOutlined,
  StarOutlined,
  InboxOutlined,
  BarChartOutlined,
  EyeInvisibleOutlined,
  CopyOutlined,
  MoreOutlined,
} from '@ant-design/icons';
import DeleteWithConfirmation from '@/components/DeleteWithConfirmation';
import { useState } from 'react';
import { useMutate } from '@/hooks/useMutate';
import { ENDPOINTS } from '@/apis/endpoints';
import { useNavigate } from 'react-router-dom';
import { data } from 'autoprefixer';

const { Text } = Typography;

const useProductContainer = (refetch) => {
  const [isOpen, toggleModal] = useModalHandler();
  const [isOpenRating, toggleModalRating] = useModalHandler();
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { mutate } = useMutate('DELETE', {
    invalidateKeys: 'products',
    onSuccess: () => {
      message.success('Product deleted successfully');
      refetch();
    },
  });
  const { mutate: update } = useMutate('PUT', {
    invalidateKeys: 'products',
    onSuccess: () => {
      message.success('Products updated successfully');
      refetch();
    },
    onError: (error) => {
      message.error(error.message || 'Failed to updated products');
    },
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
      width: 300,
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
            {record.isFeatured && (
              <Badge status="success" className="absolute -top-1 -right-1" title="Featured Product" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <Text
                className="text-[#1976D2] font-medium cursor-pointer hover:underline block truncate"
                onClick={() => navigate(`/products/${record._id}`)}
              >
                {record.name}
              </Text>
              {record.isFeatured && (
                <Tag color="gold" className="text-xs">
                  Featured
                </Tag>
              )}
            </div>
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
          <div>
            <Text className={`font-semibold text-${stockLevel.color}-600`}>{record.stock}</Text>
            {/* <Tag color={stockLevel.color} size="small" className="mt-1">
              {stockLevel.level.toUpperCase()}
            </Tag> */}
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
        <div>
          <BarChartOutlined className="text-blue-500 mb-1" />
          <Text className="text-sm block">{record.totalSold || 0}</Text>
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

    {
      title: 'Visibility',
      key: 'visibility',
      dataIndex: 'visibility',
      width: 90,
      render: (_, record) => (
        <div className="space-y-1">
          <Tag color={getStatusColor(record.visibility)} size="small">
            {record?.visibility?.toUpperCase()}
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
    {
      title: 'Active',
      key: 'active',
      width: 80,
      render: (_, record) => (
        <div className="flex justify-center">
          <Switch
            checked={record.isActive}
            onClick={(checked) => {
              record.isActive = checked;
              update({
                endpoint: ENDPOINTS.PRODUCTS.PRODUCT_BY_ID(record._id),
                data: { isActive: checked },
              });
            }}
            checkedChildren="ON"
            unCheckedChildren="OFF"
          />
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'quickActions',
      width: 140,
      fixed: 'right',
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
            onConfirm={() => mutate({ endpoint: ENDPOINTS.PRODUCTS.DELETE_PRODUCT(record._id) })}
            size="small"
          />
          <Dropdown
            overlay={
              <Menu>
                <Menu.Item
                  key="edit"
                  icon={<EditOutlined />}
                  onClick={() => {
                    setSelectedProduct(record);
                    toggleModal();
                  }}
                >
                  Edit
                </Menu.Item>
                <Menu.Item
                  key="featured"
                  icon={<StarOutlined />}
                  onClick={() => {
                    update({
                      endpoint: ENDPOINTS.PRODUCTS.PRODUCT_BY_ID(record._id),
                      data: { isFeatured: !record.isFeatured },
                    });
                  }}
                >
                  {record.isFeatured ? 'Unmark' : 'Mark'} as Featured
                </Menu.Item>
                <Menu.Item
                  key="visibility"
                  icon={record.visibility === 'public' ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                  onClick={() => {
                    update({
                      endpoint: ENDPOINTS.PRODUCTS.PRODUCT_BY_ID(record._id),
                      data: {
                        visibility: record.visibility === 'public' ? 'private' : 'public',
                        isActive: record.visibility === 'public' ? false : true,
                      },
                    });
                  }}
                >
                  Make {record.visibility === 'public' ? 'Private' : 'Public'}
                </Menu.Item>
                <Menu.Divider />
                <Menu.Item
                  key="reviews"
                  icon={<StarOutlined />}
                  onClick={() => {
                    setSelectedProduct(record);
                    toggleModalRating();
                  }}
                >
                  Reviews
                </Menu.Item>
              </Menu>
            }
            trigger={['click']}
            placement="bottomRight"
          >
            <Button size="small" type="text" icon={<MoreOutlined />} />
          </Dropdown>
        </Space>
      ),
    },
  ];

  return { isOpen, toggleModal, isOpenRating, toggleModalRating, columns, selectedProduct, setSelectedProduct };
};

export default useProductContainer;
