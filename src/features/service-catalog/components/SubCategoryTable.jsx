import PropTypes from 'prop-types';
import { Image } from 'antd';
import { useNavigate } from 'react-router-dom';
import { EditOutlined, DeleteOutlined, ArrowRightOutlined, TagsOutlined, PlusOutlined } from '@ant-design/icons';
import { DataTable, StatusBadge, EmptyState, Button } from '@/components/ds';

const SubCategoryTable = ({
  data,
  loading,
  pagination,
  onPaginationChange,
  onEdit,
  onDelete,
  onToggleStatus,
  categoryId,
  statusFilter,
  onStatusFilterChange,
  onAddSubcategory,
}) => {
  const navigate = useNavigate();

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
      render: (name, record) => (
        <div>
          <div className="font-medium text-ink-primary dark:text-ink-primary-dark">{name}</div>
          <div className="text-xs text-ink-muted dark:text-ink-muted-dark">{record.slug}</div>
        </div>
      ),
    },
    { title: 'Sort Order', dataIndex: 'sortOrder', width: 110, responsive: ['md'], sorter: (a, b) => a.sortOrder - b.sortOrder },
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
      key: 'service-groups',
      label: 'Service Groups',
      icon: <ArrowRightOutlined />,
      primary: true,
      onClick: () => navigate(`/categories/${categoryId}/${record._id}`),
    },
    { key: 'edit', label: 'Edit', icon: <EditOutlined />, onClick: () => onEdit(record) },
    { key: 'toggle', label: record.isActive ? 'Mark Inactive' : 'Mark Active', onClick: () => onToggleStatus(record) },
    {
      key: 'delete',
      label: 'Delete',
      icon: <DeleteOutlined />,
      danger: true,
      confirm: { title: 'Delete this subcategory?', description: 'Blocked if it still has service groups.' },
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
      primaryAction={{ label: 'Add Subcategory', icon: <PlusOutlined />, onClick: onAddSubcategory }}
      emptyState={
        <EmptyState
          icon={<TagsOutlined />}
          title="No subcategories yet"
          description="Subcategories group service groups under this category."
          actionLabel="Add Subcategory"
          onAction={onAddSubcategory}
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
                <div className="truncate text-xs text-ink-muted dark:text-ink-muted-dark">{record.slug}</div>
              </div>
              <StatusBadge tone={record.isActive ? 'success' : 'danger'} label={record.isActive ? 'Active' : 'Inactive'} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => navigate(`/categories/${categoryId}/${record._id}`)}>
                Service Groups
              </Button>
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

SubCategoryTable.propTypes = {
  data: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  pagination: PropTypes.object,
  onPaginationChange: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onToggleStatus: PropTypes.func.isRequired,
  categoryId: PropTypes.string.isRequired,
  statusFilter: PropTypes.string,
  onStatusFilterChange: PropTypes.func.isRequired,
  onAddSubcategory: PropTypes.func.isRequired,
};

export default SubCategoryTable;
