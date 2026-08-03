import PropTypes from 'prop-types';
import { Image } from 'antd';
import { EditOutlined, DeleteOutlined, GiftOutlined, PlusOutlined } from '@ant-design/icons';
import { DataTable, StatusBadge, EmptyState, Button } from '@/components/ds';

const AddOnTable = ({
  data,
  loading,
  pagination,
  onPaginationChange,
  onEdit,
  onDelete,
  onToggleStatus,
  serviceFilter,
  onServiceFilterChange,
  serviceOptions,
  statusFilter,
  onStatusFilterChange,
  onAddAddOn,
}) => {
  const columns = [
    {
      title: 'Image',
      dataIndex: 'image',
      width: 64,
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
      render: (name) => <span className="font-medium text-ink-primary dark:text-ink-primary-dark">{name}</span>,
    },
    { title: 'Price', dataIndex: 'price', width: 100, sorter: (a, b) => a.price - b.price, render: (price) => `₹${price}` },
    {
      title: 'Linked to',
      width: 140,
      responsive: ['md'],
      render: (_, record) =>
        record.service ? (
          <StatusBadge tone="info" label="Service" />
        ) : (
          <StatusBadge tone="neutral" label="Service Group" />
        ),
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      width: 110,
      sorter: (a, b) => Number(a.isActive) - Number(b.isActive),
      render: (isActive) => <StatusBadge tone={isActive ? 'success' : 'danger'} label={isActive ? 'Active' : 'Inactive'} />,
    },
  ];

  const rowActions = (record) => [
    { key: 'edit', label: 'Edit', icon: <EditOutlined />, onClick: () => onEdit(record) },
    { key: 'toggle', label: record.isActive ? 'Mark Inactive' : 'Mark Active', onClick: () => onToggleStatus(record) },
    {
      key: 'delete',
      label: 'Delete',
      icon: <DeleteOutlined />,
      danger: true,
      confirm: { title: 'Delete this add-on?' },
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
          key: 'service',
          placeholder: 'Filter by service',
          value: serviceFilter,
          onChange: onServiceFilterChange,
          options: serviceOptions,
          showSearch: true,
          className: 'w-56',
        },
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
      primaryAction={{ label: 'Add Add-on', icon: <PlusOutlined />, onClick: onAddAddOn }}
      emptyState={
        <EmptyState
          icon={<GiftOutlined />}
          title="No add-ons yet"
          description="Add-ons let vendors offer optional extras alongside a Service or Service Group."
          actionLabel="Add your first Add-on"
          onAction={onAddAddOn}
        />
      }
      mobileCard={(record) => (
        <div className="flex items-start gap-3">
          {record.image ? (
            <Image src={record.image.url} alt="" width={44} height={44} className="rounded-lg object-cover" />
          ) : (
            <div className="h-11 w-11 shrink-0 rounded-lg bg-surface-sunken dark:bg-surface-dark-sunken" />
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="truncate font-medium text-ink-primary dark:text-ink-primary-dark">{record.name}</div>
                <div className="text-xs text-ink-muted dark:text-ink-muted-dark">₹{record.price}</div>
              </div>
              <StatusBadge tone={record.isActive ? 'success' : 'danger'} label={record.isActive ? 'Active' : 'Inactive'} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => onEdit(record)}>
                Edit
              </Button>
              <Button variant="secondary" danger onClick={() => onDelete(record)}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    />
  );
};

AddOnTable.propTypes = {
  data: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  pagination: PropTypes.object,
  onPaginationChange: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onToggleStatus: PropTypes.func.isRequired,
  serviceFilter: PropTypes.string,
  onServiceFilterChange: PropTypes.func.isRequired,
  serviceOptions: PropTypes.array,
  statusFilter: PropTypes.string,
  onStatusFilterChange: PropTypes.func.isRequired,
  onAddAddOn: PropTypes.func.isRequired,
};

export default AddOnTable;
