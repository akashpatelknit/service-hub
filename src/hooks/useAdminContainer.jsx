import useModalHandler from '@/hooks/useModal';
import { Button, Space, Typography, Tag, Tooltip, message, Avatar, Badge } from 'antd';
import {
  EditOutlined,
  LockOutlined,
  UnlockOutlined,
  UserOutlined,
  CrownOutlined,
  EnvironmentOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  StopOutlined,
  SafetyOutlined,
} from '@ant-design/icons';
import DeleteWithConfirmation from '@/components/DeleteWithConfirmation';
import { useState } from 'react';
import { useMutate } from '@/hooks/useMutate';
import dayjs from 'dayjs';
import { ENDPOINTS } from '@/apis/endpoints';

const { Text } = Typography;

const useAdminContainer = (refetch) => {
  const [isOpen, toggleModal] = useModalHandler();
  const [selectedAdmin, setSelectedAdmin] = useState(null);

  // Delete admin mutation
  const { mutate: deleteAdmin, isPending: isDeleting } = useMutate('DELETE', {
    invalidateKeys: ['admins'],
    refetchKeys: ['admins'],
    onSuccess: () => {
      message.success('Admin deleted successfully');
      refetch();
    },
    onError: (error) => {
      message.error(`Failed to delete admin: ${error.message}`);
    },
  });

  // Block/Unblock admin mutation
  const { mutate: toggleBlock, isPending: isToggling } = useMutate('PATCH', {
    invalidateKeys: ['admins'],
    onSuccess: (data) => {
      message.success(`Admin ${data.isBlocked ? 'blocked' : 'unblocked'} successfully`);
      refetch();
    },
    onError: (error) => {
      message.error(`Failed to update admin: ${error.message}`);
    },
  });

  // Helper functions
  const getRoleBadge = (role) => {
    if (role === 'admin') {
      return (
        <Tag icon={<CrownOutlined />} color="gold">
          FULL ADMIN
        </Tag>
      );
    }
    return (
      <Tag icon={<UserOutlined />} color="blue">
        SUB ADMIN
      </Tag>
    );
  };

  const getStatusColor = (isBlocked) => {
    return isBlocked ? 'error' : 'success';
  };

  const getStatusText = (isBlocked) => {
    return isBlocked ? 'BLOCKED' : 'ACTIVE';
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return dayjs(date).format('MMM DD, YYYY');
  };

  const getLocationDisplay = (admin) => {
    if (admin.role === 'admin' || admin.hasAllLocationAccess) {
      return (
        <Tag color="green" icon={<EnvironmentOutlined />}>
          All Locations
        </Tag>
      );
    }

    if (!admin.assignedLocations || admin.assignedLocations.length === 0) {
      return <Tag color="default">No Locations</Tag>;
    }

    const locations = admin.assignedLocations.slice(0, 2);
    const remaining = admin.assignedLocations.length - 2;

    return (
      <div className="flex flex-wrap gap-1">
        {locations.map((loc, idx) => (
          <Tag key={idx} color="blue" size="small">
            {loc}
          </Tag>
        ))}
        {remaining > 0 && (
          <Tag size="small" color="default">
            +{remaining}
          </Tag>
        )}
      </div>
    );
  };

  const getPermissionsSummary = (permissions) => {
    if (!permissions) return { total: 0, resources: [] };

    const resources = Object.entries(permissions)
      .filter(([_, actions]) => actions && actions.length > 0)
      .map(([resource]) => resource);

    return {
      total: resources.length,
      resources: resources.slice(0, 3),
      remaining: Math.max(0, resources.length - 3),
    };
  };

  const getPermissionBadges = (permissions) => {
    const summary = getPermissionsSummary(permissions);

    if (summary.total === 0) {
      return <Text className="text-xs text-gray-400">No permissions</Text>;
    }

    return (
      <div className="flex flex-wrap gap-1">
        {summary.resources.map((resource) => (
          <Tag key={resource} size="small" color="purple">
            {resource}
          </Tag>
        ))}
        {summary.remaining > 0 && (
          <Tag size="small" color="default">
            +{summary.remaining} more
          </Tag>
        )}
      </div>
    );
  };

  // Action handlers
  const handleToggleBlock = (admin) => {
    toggleBlock({
      endpoint: ENDPOINTS.ADMIN.TOGGLE_BLOCK(admin._id),
      data: { isBlocked: !admin.isBlocked },
    });
  };

  const handleDelete = (admin) => {
    deleteAdmin({
      endpoint: ENDPOINTS.ADMIN.DELETE(admin._id),
    });
  };

  const handleEdit = (admin) => {
    setSelectedAdmin(admin);
    toggleModal();
  };

  // Table columns
  const columns = [
    // Admin Details
    {
      title: 'Admin Details',
      key: 'adminDetails',
      width: 280,
      fixed: 'left',
      render: (_, record) => {
        return (
          <div className="flex items-start gap-3">
            <Avatar size={48} src={record.avatar} icon={<UserOutlined />} className="flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Text className="font-medium text-base truncate block">{record.fullName}</Text>
                {record.role === 'admin' && <CrownOutlined className="text-yellow-500" />}
              </div>
              <Text className="text-sm text-gray-600 block truncate">@{record.username}</Text>
              <Text className="text-xs text-gray-500 block truncate">{record.email}</Text>
            </div>
          </div>
        );
      },
    },

    // Role & Status
    {
      title: 'Role & Status',
      key: 'roleStatus',
      width: 160,
      render: (_, record) => (
        <div className="space-y-2">
          {getRoleBadge(record.role)}
          <Tag
            color={getStatusColor(record.isBlocked)}
            icon={record.isBlocked ? <StopOutlined /> : <CheckCircleOutlined />}
          >
            {getStatusText(record.isBlocked)}
          </Tag>
        </div>
      ),
      filters: [
        { text: 'Full Admin', value: 'admin' },
        { text: 'Sub Admin', value: 'sub_admin' },
      ],
      onFilter: (value, record) => record.role === value,
    },

    // Locations
    {
      title: 'Location Access',
      key: 'locations',
      width: 200,
      render: (_, record) => (
        <div className="space-y-1">
          {getLocationDisplay(record)}
          {!record.hasAllLocationAccess && record.assignedLocations && (
            <Text className="text-xs text-gray-500">{record.assignedLocations.length} location(s)</Text>
          )}
        </div>
      ),
    },

    // Permissions
    {
      title: 'Permissions',
      key: 'permissions',
      width: 220,
      render: (_, record) => {
        if (record.role === 'admin') {
          return (
            <Tag color="gold" icon={<SafetyOutlined />}>
              Full Access
            </Tag>
          );
        }

        const summary = getPermissionsSummary(record.permissions);

        return (
          <div className="space-y-1">
            <div className="flex items-center gap-2 mb-1">
              <Badge count={summary.total} showZero color="purple" />
              <Text className="text-xs text-gray-600">Resource(s)</Text>
            </div>
            {getPermissionBadges(record.permissions)}
          </div>
        );
      },
    },

    // Created Date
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
          {record.updatedAt && record.updatedAt !== record.createdAt && (
            <Text className="text-xs text-gray-500">Updated: {formatDate(record.updatedAt)}</Text>
          )}
        </div>
      ),
      sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
    },

    // Actions
    {
      title: 'Actions',
      key: 'actions',
      width: 180,
      fixed: 'right',
      render: (_, record) => {
        // Can't modify self or other full admins
        const canModify = record.role === 'sub_admin';

        return (
          <Space size="small">
            <Tooltip title="Edit Admin">
              <Button
                icon={<EditOutlined />}
                size="small"
                type="text"
                onClick={() => handleEdit(record)}
                disabled={!canModify}
              />
            </Tooltip>

            <Tooltip title={record.isBlocked ? 'Unblock Admin' : 'Block Admin'}>
              <Button
                icon={record.isBlocked ? <UnlockOutlined /> : <LockOutlined />}
                size="small"
                type="text"
                danger={!record.isBlocked}
                loading={isToggling}
                onClick={() => handleToggleBlock(record)}
                disabled={!canModify}
              />
            </Tooltip>

            <DeleteWithConfirmation
              title="admin"
              onConfirm={() => handleDelete(record)}
              size="small"
              loading={isDeleting}
              disabled={!canModify}
            />
          </Space>
        );
      },
    },
  ];

  return {
    isOpen,
    toggleModal,
    columns,
    selectedAdmin,
    setSelectedAdmin,
    isDeleting,
    isToggling,
  };
};

export default useAdminContainer;
