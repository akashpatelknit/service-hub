import PropTypes from 'prop-types';
import { Image, Rate } from 'antd';
import { EditOutlined, DeleteOutlined, ToolOutlined, PlusOutlined } from '@ant-design/icons';
import { DataTable, StatusBadge, EmptyState, Button } from '@/components/ds';

const ServiceTable = ({
  data,
  loading,
  pagination,
  onPaginationChange,
  onEdit,
  onDelete,
  onToggleStatus,
  search,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  categoryOptions,
  subcategoryFilter,
  onSubcategoryFilterChange,
  subcategoryOptions,
  statusFilter,
  onStatusFilterChange,
  onAddService,
  serviceGroupBanner,
}) => {
  const columns = [
    {
      title: 'Image',
      dataIndex: 'images',
      width: 64,
      render: (images) =>
        images?.[0] ? (
          <Image src={images[0].url} alt="" width={40} height={40} className="rounded-lg object-cover" />
        ) : (
          <div className="h-10 w-10 rounded-lg bg-surface-sunken dark:bg-surface-dark-sunken" />
        ),
    },
    {
      title: 'Name',
      dataIndex: 'name',
      width: 400,
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (name, record) => (
        <div>
          <div className="font-medium text-ink-primary dark:text-ink-primary-dark">{name}</div>
          <div className="text-xs text-ink-muted dark:text-ink-muted-dark">{record.slug}</div>
        </div>
      ),
    },
    { title: 'Price', dataIndex: 'price', width: 100, sorter: (a, b) => a.price - b.price, render: (price) => `₹${price}` },
    {
      title: 'Duration',
      dataIndex: 'durationMins',
      width: 110,
      responsive: ['md'],
      sorter: (a, b) => (a.durationMins ?? 0) - (b.durationMins ?? 0),
      render: (durationMins) => (durationMins != null ? `${durationMins} min` : '—'),
    },
    {
      title: 'Rating',
      dataIndex: 'rating',
      width: 160,
      responsive: ['lg'],
      sorter: (a, b) => (a.rating?.average ?? 0) - (b.rating?.average ?? 0),
      render: (rating) => (
        <div className="flex items-center gap-1">
          <Rate disabled allowHalf value={rating?.average ?? 0} className="text-sm" />
          <span className="text-xs text-ink-muted dark:text-ink-muted-dark">({rating?.count ?? 0})</span>
        </div>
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
      confirm: { title: 'Delete this service?', description: 'Blocked if it has vendor requests or add-ons attached.' },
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
      searchPlaceholder="Search name/description"
      searchValue={search}
      onSearch={onSearchChange}
      filters={[
        {
          key: 'category',
          placeholder: 'Category',
          value: categoryFilter,
          onChange: onCategoryFilterChange,
          options: categoryOptions,
          showSearch: true,
        },
        {
          key: 'subcategory',
          placeholder: 'Subcategory',
          value: subcategoryFilter,
          onChange: onSubcategoryFilterChange,
          options: subcategoryOptions,
          showSearch: true,
          disabled: !categoryFilter,
        },
        {
          key: 'status',
          placeholder: 'Status',
          value: statusFilter,
          onChange: onStatusFilterChange,
          options: [
            { label: 'Active', value: 'true' },
            { label: 'Inactive', value: 'false' },
          ],
          className: 'w-32',
        },
      ]}
      primaryAction={{ label: 'Add Service', icon: <PlusOutlined />, onClick: onAddService }}
      toolbarExtra={serviceGroupBanner}
      emptyState={
        <EmptyState
          icon={<ToolOutlined />}
          title="No services yet"
          description="Services are the catalog leaves vendors request to offer — add one to get started."
          actionLabel="Add Service"
          onAction={onAddService}
        />
      }
      mobileCard={(record) => (
        <div className="flex items-start gap-3">
          {record.images?.[0] ? (
            <Image src={record.images[0].url} alt="" width={44} height={44} className="rounded-lg object-cover" />
          ) : (
            <div className="h-11 w-11 shrink-0 rounded-lg bg-surface-sunken dark:bg-surface-dark-sunken" />
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="truncate font-medium text-ink-primary dark:text-ink-primary-dark">{record.name}</div>
                <div className="text-xs text-ink-muted dark:text-ink-muted-dark">
                  ₹{record.price} · {record.durationMins != null ? `${record.durationMins} min` : '—'}
                </div>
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

ServiceTable.propTypes = {
  data: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  pagination: PropTypes.object,
  onPaginationChange: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onToggleStatus: PropTypes.func.isRequired,
  search: PropTypes.string,
  onSearchChange: PropTypes.func.isRequired,
  categoryFilter: PropTypes.string,
  onCategoryFilterChange: PropTypes.func.isRequired,
  categoryOptions: PropTypes.array,
  subcategoryFilter: PropTypes.string,
  onSubcategoryFilterChange: PropTypes.func.isRequired,
  subcategoryOptions: PropTypes.array,
  statusFilter: PropTypes.string,
  onStatusFilterChange: PropTypes.func.isRequired,
  onAddService: PropTypes.func.isRequired,
  serviceGroupBanner: PropTypes.node,
};

export default ServiceTable;
