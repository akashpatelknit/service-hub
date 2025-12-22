import useModalHandler from '@/hooks/useModal';
import { Button, Space, Typography, Tag, Tooltip, Switch, message, Avatar } from 'antd';
import { EditOutlined, CalendarOutlined, CheckCircleOutlined, SettingOutlined } from '@ant-design/icons';
import DeleteWithConfirmation from '@/components/DeleteWithConfirmation';
import { useState } from 'react';
import { useMutate } from '@/hooks/useMutate';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { ENDPOINTS } from '@/apis/endpoints';

const { Text } = Typography;

const useAddOnContainer = (refetch) => {
  const [isOpen, toggleModal] = useModalHandler();
  const [selectedAddOn, setSelectedAddOn] = useState(null);

  const { mutate: deleteAddOn, isPending: isDeleting } = useMutate('DELETE', {
    invalidateKeys: ['addons'],
    refetchKeys: ['addons'],
    onSuccess: () => {
      message.success('Add-on deleted successfully');
      refetch();
    },
  });

  const { mutate: toggleStatus, isPending: isToggling } = useMutate('PUT', {
    invalidateKeys: ['addons'],
    onSuccess: () => {
      message.success('Add-on status updated successfully');
      refetch();
    },
    onError: (error) => {
      message.error(`Failed to update status: ${error.message}`);
    },
  });

  // Configure the restore mutation
  const { mutate: restoreAddOn, isPending: isRestoring } = useMutate('PUT', {
    invalidateKeys: ['addons'],
    onSuccess: () => {
      message.success('Add-on restored successfully');
    },
    onError: (error) => {
      message.error(`Failed to restore add-on: ${error.message}`);
    },
  });

  const formatPrice = (price, currency = 'INR') => {
    const symbol = currency === 'INR' ? '₹' : '$';
    return `${symbol}${price?.toLocaleString() || 0}`;
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return dayjs(date).format('MMM DD, YYYY');
  };

  const getImageCount = (images) => {
    return images?.length || 0;
  };

  const getServiceTemplateCount = (serviceTemplates) => {
    return serviceTemplates?.length || 0;
  };

  const handleSoftDelete = (addon) => {
    deleteAddOn({
      endpoint: ENDPOINTS.ADDON.SOFT_DELETE(addon._id),
    });
  };

  const handleRestore = (addon) => {
    restoreAddOn({
      endpoint: ENDPOINTS.ADDON.RESTORE(addon._id), // Assume this endpoint exists
      data: { isDeleted: false },
    });
  };

  const columns = [
    {
      title: 'Add-On Details',
      key: 'addonDetails',
      width: 300,
      fixed: 'left',
      render: (_, record) => {
        return (
          <div className="flex items-start gap-3">
            <Avatar size={45} icon={<SettingOutlined />} src={record?.image} shape="square" />
            <div className="flex flex-col">
              <Text className="text-[#1976D2] font-medium block truncate">{record.name}</Text>
              <div className="flex items-center gap-2">Slug: {record.slug}</div>
            </div>
          </div>
        );
      },
    },

    {
      title: 'Price',
      key: 'price',
      width: 120,
      sorter: (a, b) => a.pricing?.price - b.pricing?.price,
      render: (_, record) => {
        return <Text>{formatPrice(record.pricing?.price, record.pricing?.currency)}</Text>;
      },
    },

    // Status
    {
      title: 'Status',
      key: 'status',
      width: 120,
      render: (_, record) => {
        return (
          <div className="space-y-1">
            {!record.isDeleted && (
              <div className="flex items-center gap-1">
                <Switch
                  checked={record.isActive}
                  onChange={(checked) => {
                    record.isActive = checked;
                    toggleStatus({
                      endpoint: ENDPOINTS.ADDON.UPDATE(record._id),
                      data: { isActive: checked },
                    });
                  }}
                />
                <Text className="text-gray-500">{record.isActive ? 'Active' : 'Inactive'}</Text>
              </div>
            )}
          </div>
        );
      },
    },

    // Service Templates
    {
      title: 'Service Templates',
      key: 'serviceTemplates',
      width: 140,
      render: (_, record) => {
        const templateCount = getServiceTemplateCount(record.serviceTemplates);
        return <Text>{templateCount}</Text>;
      },
    },

    // Tags
    {
      title: 'Tags',
      key: 'tags',
      width: 160,
      render: (_, record) => {
        const tags = record.tags || [];
        const displayTags = tags.slice(0, 3);
        const remainingCount = tags.length - 3;

        return (
          <div className="space-y-1">
            <div className="flex flex-wrap gap-1">
              {displayTags.map((tag, index) => (
                <Tag key={index} size="small" color="blue">
                  {tag}
                </Tag>
              ))}
              {remainingCount > 0 && (
                <Tag size="small" color="default">
                  +{remainingCount}
                </Tag>
              )}
            </div>
            {tags.length === 0 && <Text className="text-xs text-gray-400">No tags</Text>}
          </div>
        );
      },
    },

    // Created Info
    {
      title: 'Created',
      key: 'created',
      width: 140,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1">
            <CalendarOutlined className="text-green-500 text-xs" />
            <Text className="text-xs">{formatDate(record.createdAt)}</Text>
          </div>
        </div>
      ),
      sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
    },

    {
      title: 'Actions',
      key: 'actions',
      width: 140,
      render: (_, record) => (
        <Space size="small">
          <Button
            icon={<EditOutlined />}
            size="small"
            type="text"
            onClick={() => {
              setSelectedAddOn(record);
              toggleModal();
            }}
            // disabled={record.isDeleted}
          />
          {!record.isDeleted ? (
            <DeleteWithConfirmation
              title="add-on"
              onConfirm={() => handleSoftDelete(record)}
              size="small"
              loading={isDeleting}
            />
          ) : (
            <Tooltip title="Restore Add-On">
              <Button
                icon={<CheckCircleOutlined />}
                size="small"
                type="text"
                loading={isRestoring}
                onClick={() => handleRestore(record)}
              />
            </Tooltip>
          )}
        </Space>
      ),
    },
  ];

  const sortedColumns = columns.map((col) => {
    if (col.key === 'serviceTemplates' || col.key === 'images') {
      return {
        ...col,
        sorter: (a, b) => {
          if (col.key === 'serviceTemplates') {
            const countA = getServiceTemplateCount(a.serviceTemplates);
            const countB = getServiceTemplateCount(b.serviceTemplates);
            return countA - countB;
          }
          if (col.key === 'images') {
            const countA = getImageCount(a.images);
            const countB = getImageCount(b.images);
            return countA - countB;
          }
          return 0;
        },
      };
    }
    return col;
  });

  return {
    isOpen,
    toggleModal,
    columns: sortedColumns,
    selectedAddOn,
    setSelectedAddOn,
    isDeleting,
    isToggling,
    isRestoring,
  };
};

export default useAddOnContainer;
