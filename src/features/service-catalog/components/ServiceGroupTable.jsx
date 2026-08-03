import PropTypes from 'prop-types';
import { Image } from 'antd';
import { useNavigate } from 'react-router-dom';
import { EditOutlined, DeleteOutlined, ArrowRightOutlined, FolderOutlined, PlusOutlined } from '@ant-design/icons';
import { DataTable, StatusBadge, EmptyState } from '@/components/ds';

const ServiceGroupTable = ({
  data,
  loading,
  pagination,
  onPaginationChange,
  onEdit,
  onDelete,
  onToggleStatus,
  statusFilter,
  onStatusFilterChange,
  onAddServiceGroup,
}) => {
  const navigate = useNavigate();

  const columns = [
    {
      title: 'Image',
      dataIndex: 'image',
      width: 64,
      mobileHidden: true,
      render: (image) =>
        image ? (
          <Image src={image.url} alt="" width={40} height={40} className="rounded-lg object-cover" />
        ) : (
          <div className="h-10 w-10 rounded-lg bg-surface-sunken dark:bg-surface-dark-sunken" />
        ),
    },
    {
      title: 'Name',
      dataIndex: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (name, record) => (
        <div className="min-w-0">
          <div className="truncate font-medium text-ink-primary dark:text-ink-primary-dark">{name}</div>
          <div className="truncate text-xs text-ink-muted dark:text-ink-muted-dark">{record.slug}</div>
        </div>
      ),
    },
    { title: 'Sort Order', dataIndex: 'sortOrder', width: 110, sorter: (a, b) => a.sortOrder - b.sortOrder },
    {
      title: 'Status',
      dataIndex: 'isActive',
      width: 110,
      sorter: (a, b) => Number(a.isActive) - Number(b.isActive),
      render: (isActive) => <StatusBadge tone={isActive ? 'success' : 'danger'} label={isActive ? 'Active' : 'Inactive'} />,
    },
  ];

  const rowActions = (record) => [
    {
      key: 'services',
      label: 'Services',
      icon: <ArrowRightOutlined />,
      primary: true,
      onClick: () => navigate(`/services?serviceGroup=${record._id}`),
    },
    { key: 'edit', label: 'Edit', icon: <EditOutlined />, onClick: () => onEdit(record) },
    { key: 'toggle', label: record.isActive ? 'Mark Inactive' : 'Mark Active', onClick: () => onToggleStatus(record) },
    {
      key: 'delete',
      label: 'Delete',
      icon: <DeleteOutlined />,
      danger: true,
      confirm: { title: 'Delete this service group?', description: 'Blocked if it still has services.' },
      onClick: () => onDelete(record),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={data}
      loading={loading}
      actions={rowActions}
      pagination={pagination}
      onPaginationChange={onPaginationChange}
      filters={[
        {
          key: 'status',
          placeholder: 'Filter by status',
          value: statusFilter,
          onChange: onStatusFilterChange,
          options: [
            { label: 'Active', value: 'true' },
            { label: 'Inactive', value: 'false' },
          ],
        },
      ]}
      primaryAction={{ label: 'Add Service Group', icon: <PlusOutlined />, onClick: onAddServiceGroup }}
      emptyState={
        <EmptyState
          icon={<FolderOutlined />}
          title="No service groups yet"
          description="Service groups bundle related services under this subcategory."
          actionLabel="Add Service Group"
          onAction={onAddServiceGroup}
        />
      }
    />
  );
};

ServiceGroupTable.propTypes = {
  data: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  pagination: PropTypes.object,
  onPaginationChange: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onToggleStatus: PropTypes.func.isRequired,
  statusFilter: PropTypes.string,
  onStatusFilterChange: PropTypes.func.isRequired,
  onAddServiceGroup: PropTypes.func.isRequired,
};

export default ServiceGroupTable;
