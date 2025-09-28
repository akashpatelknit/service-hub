import useModalHandler from '@/hooks/useModal';
import { Button, Space, Typography, Tag, Tooltip, Dropdown, Menu, Switch, message } from 'antd';
import {
  EditOutlined,
  EyeOutlined,
  PictureOutlined,
  CopyOutlined,
  MoreOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  DeleteOutlined,
  BarChartOutlined,
  SendOutlined,
  AppstoreAddOutlined,
  CalendarOutlined,
  UserOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import DeleteWithConfirmation from '@/components/DeleteWithConfirmation';
import { useState } from 'react';
import { useMutate } from '@/hooks/useMutate';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { ENDPOINTS } from '@/apis/endpoints';

const { Text } = Typography;

const useAddOnContainer = (refetch) => {
  const navigate = useNavigate();
  const [isOpen, toggleModal] = useModalHandler();
  const [selectedAddOn, setSelectedAddOn] = useState(null);

  const { mutate: deleteAddOn, isPending: isDeleting } = useMutate('DELETE', {
    invalidateKeys: ['addons'],
    refetchKeys: ['addons'],
    onSuccess: () => {
      message.success('Add-on deleted successfully');
      refetch();
    },
    onError: (error) => {
      message.error(`Failed to delete add-on: ${error.message}`);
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

  const getStatusColor = (isActive, isDeleted) => {
    if (isDeleted) return 'error';
    return isActive ? 'success' : 'default';
  };

  const getStatusText = (isActive, isDeleted) => {
    if (isDeleted) return 'DELETED';
    return isActive ? 'ACTIVE' : 'INACTIVE';
  };

  const formatPrice = (price, currency = 'INR') => {
    const symbol = currency === 'INR' ? '₹' : '$';
    return `${symbol}${price?.toLocaleString() || 0}`;
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return dayjs(date).format('MMM DD, YYYY');
  };

  const getPrimaryImage = (images) => {
    if (!images || images.length === 0) return null;
    const primary = images.find((img) => img.isPrimary);
    return primary ? primary.url : images[0]?.url;
  };

  const getImageCount = (images) => {
    return images?.length || 0;
  };

  const truncateText = (text, maxLength = 100) => {
    if (!text) return 'No description';
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  };

  const getServiceTemplateCount = (serviceTemplates) => {
    return serviceTemplates?.length || 0;
  };

  // Action Handlers with proper API calls
  const handleDuplicate = (addon) => {
    console.log('Duplicating add-on:', addon._id);
    // Implementation for duplicating add-on
  };

  const handleToggleStatus = (addon, newStatus) => {
    toggleStatus({
      endpoint: ENDPOINTS.ADDON.UPDATE(addon._id),
      data: { isActive: newStatus },
    });
  };

  const handlePreview = (addon) => {
    console.log('Previewing add-on:', addon._id);
    // Implementation for previewing add-on
  };

  const handleEditImages = (addon) => {
    console.log('Editing images for add-on:', addon._id);
    // Implementation for editing images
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

  const handleExport = (addon) => {
    console.log('Exporting data for add-on:', addon._id);
    // Implementation for exporting add-on data
  };

  const columns = [
    // AddOn Info
    {
      title: 'Add-On Details',
      key: 'addonDetails',
      width: 300,
      fixed: 'left',
      render: (_, record) => {
        return (
          <div className="flex items-start gap-3">
            <div className="flex-1 min-w-0">
              <Text
                className="text-[#1976D2] font-medium cursor-pointer hover:underline block truncate"
                onClick={() => navigate(`/addons/${record._id}`)}
              >
                {record.name}
              </Text>
              <Text className="text-sm text-gray-600 block mb-2">{truncateText(record.description, 80)}</Text>
              <div className="flex items-center gap-2">
                <Text className="text-lg font-semibold text-green-600">
                  {formatPrice(record.pricing?.price, record.pricing?.currency)}
                </Text>
              </div>
            </div>
          </div>
        );
      },
    },

    // Status
    {
      title: 'Status',
      key: 'status',
      width: 120,
      render: (_, record) => {
        const statusColor = getStatusColor(record.isActive, record.isDeleted);
        const statusText = getStatusText(record.isActive, record.isDeleted);

        return (
          <div className="space-y-1">
            <Tag color={statusColor} size="small">
              {statusText}
            </Tag>
            {!record.isDeleted && (
              <div className="flex items-center gap-1">
                <Switch
                  size="small"
                  checked={record.isActive}
                  loading={isToggling}
                  onChange={(checked) => handleToggleStatus(record, checked)}
                />
                <Text className="text-xs text-gray-500">{record.isActive ? 'Active' : 'Inactive'}</Text>
              </div>
            )}
          </div>
        );
      },
      filters: [
        { text: 'Active', value: 'active' },
        { text: 'Inactive', value: 'inactive' },
        { text: 'Deleted', value: 'deleted' },
      ],
      onFilter: (value, record) => {
        if (value === 'active') return record.isActive && !record.isDeleted;
        if (value === 'inactive') return !record.isActive && !record.isDeleted;
        if (value === 'deleted') return record.isDeleted;
        return false;
      },
    },

    // Service Templates
    {
      title: 'Service Templates',
      key: 'serviceTemplates',
      width: 140,
      render: (_, record) => {
        const templateCount = getServiceTemplateCount(record.serviceTemplates);

        return (
          <div>
            <div className="flex items-center gap-1">
              <AppstoreAddOutlined className="text-blue-500" />
              <Text className="text-lg font-semibold">{templateCount}</Text>
            </div>
            <Text className="text-xs text-gray-500">Templates</Text>
          </div>
        );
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
          {record.createdBy && (
            <div className="flex items-center gap-1">
              <UserOutlined className="text-blue-500 text-xs" />
              <Text className="text-xs text-gray-600">Admin</Text>
            </div>
          )}
          {record.updatedAt && record.updatedAt !== record.createdAt && (
            <Text className="text-xs text-gray-500">Updated: {formatDate(record.updatedAt)}</Text>
          )}
        </div>
      ),
      sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
    },

    // Quick Actions
    {
      title: 'Actions',
      key: 'actions',
      width: 140,
      render: (_, record) => (
        <Space size="small">
          {/* <Tooltip title="View Details">
            <Button icon={<EyeOutlined />} size="small" type="text" onClick={() => navigate(`/addons/${record._id}`)} />
          </Tooltip> */}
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

    // More Actions
    // {
    //   title: 'More',
    //   key: 'moreActions',
    //   width: 80,
    //   fixed: 'right',
    //   render: (_, record) => (
    //     <Dropdown
    //       overlay={
    //         <Menu>
    //           <Menu.Item key="duplicate" icon={<CopyOutlined />} onClick={() => handleDuplicate(record)}>
    //             Duplicate
    //           </Menu.Item>
    //           <Menu.Item
    //             key="toggle-status"
    //             icon={record.isActive ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
    //             onClick={() => handleToggleStatus(record, !record.isActive)}
    //             disabled={record.isDeleted || isToggling}
    //           >
    //             {record.isActive ? 'Deactivate' : 'Activate'}
    //           </Menu.Item>
    //           <Menu.Item
    //             key="manage-templates"
    //             icon={<AppstoreAddOutlined />}
    //             onClick={() => navigate(`/addons/${record._id}/templates`)}
    //           >
    //             Manage Templates
    //           </Menu.Item>
    //           <Menu.Divider />
    //           <Menu.Item key="preview" icon={<EyeOutlined />} onClick={() => handlePreview(record)}>
    //             Preview
    //           </Menu.Item>
    //           <Menu.Item
    //             key="analytics"
    //             icon={<BarChartOutlined />}
    //             onClick={() => navigate(`/addons/${record._id}/analytics`)}
    //           >
    //             Detailed Analytics
    //           </Menu.Item>
    //           <Menu.Item key="edit-images" icon={<PictureOutlined />} onClick={() => handleEditImages(record)}>
    //             Manage Images
    //           </Menu.Item>
    //           <Menu.Divider />
    //           {!record.isDeleted ? (
    //             <Menu.Item
    //               key="soft-delete"
    //               icon={<DeleteOutlined />}
    //               onClick={() => handleSoftDelete(record)}
    //               danger
    //               disabled={isDeleting}
    //             >
    //               Soft Delete
    //             </Menu.Item>
    //           ) : (
    //             <Menu.Item
    //               key="restore"
    //               icon={<CheckCircleOutlined />}
    //               onClick={() => handleRestore(record)}
    //               disabled={isRestoring}
    //             >
    //               Restore
    //             </Menu.Item>
    //           )}
    //           <Menu.Item key="export" icon={<SendOutlined />} onClick={() => handleExport(record)}>
    //             Export Data
    //           </Menu.Item>
    //         </Menu>
    //       }
    //       trigger={['click']}
    //       placement="bottomRight"
    //     >
    //       <Button size="small" type="text" icon={<MoreOutlined />} />
    //     </Dropdown>
    //   ),
    // },
  ];

  // Additional helper functions
  const getAddOnPerformance = (record) => {
    // Mock performance calculation - replace with actual analytics
    const templateCount = getServiceTemplateCount(record.serviceTemplates);
    const imageCount = getImageCount(record.images);
    const hasDescription = record.description && record.description.length > 10;
    const hasTags = record.tags && record.tags.length > 0;

    const completenessScore = [templateCount > 0, imageCount > 0, hasDescription, hasTags, record.isActive].filter(
      Boolean
    ).length;

    return {
      completeness: Math.round((completenessScore / 5) * 100),
      status: completenessScore >= 4 ? 'excellent' : completenessScore >= 3 ? 'good' : 'needs-improvement',
    };
  };

  const getAddOnCategory = (tags) => {
    if (!tags || tags.length === 0) return 'uncategorized';

    // Simple categorization based on common tags
    const categoryMapping = {
      installation: 'installation',
      maintenance: 'maintenance',
      repair: 'repair',
      cleaning: 'cleaning',
      premium: 'premium',
      basic: 'basic',
    };

    for (const tag of tags) {
      if (categoryMapping[tag.toLowerCase()]) {
        return categoryMapping[tag.toLowerCase()];
      }
    }
    return 'general';
  };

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
