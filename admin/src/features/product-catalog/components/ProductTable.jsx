import PropTypes from 'prop-types';
import { Image } from 'antd';
import { EditOutlined, DeleteOutlined, AppstoreOutlined, PlusOutlined } from '@ant-design/icons';
import { DataTable, StatusBadge, EmptyState } from '@/components/ds';

const currency = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`;

const ProductTable = ({
  data,
  loading,
  pagination,
  onPaginationChange,
  searchValue,
  onSearch,
  categoryFilter,
  onCategoryFilterChange,
  categoryOptions,
  statusFilter,
  onStatusFilterChange,
  onEdit,
  onDelete,
  onToggleStatus,
  onAddProduct,
}) => {
  const columns = [
    {
      title: 'Image',
      dataIndex: 'images',
      width: 64,
      mobileHidden: true,
      render: (images) =>
        images?.[0]?.url ? (
          <Image src={images[0].url} alt="" width={40} height={40} className="rounded-lg object-cover" />
        ) : (
          <div className="h-10 w-10 rounded-lg bg-surface-sunken dark:bg-surface-dark-sunken" />
        ),
    },
    {
      title: 'Product',
      dataIndex: 'name',
      render: (name, record) => (
        <div className="min-w-0">
          <div className="truncate font-medium text-ink-primary dark:text-ink-primary-dark">{name}</div>
          <div className="truncate text-xs text-ink-muted dark:text-ink-muted-dark">{record.sku}</div>
        </div>
      ),
    },
    {
      title: 'Category',
      key: 'category',
      responsive: ['md'],
      render: (_, record) => record.category?.name ?? <span className="text-ink-muted dark:text-ink-muted-dark">—</span>,
    },
    {
      title: 'Price',
      key: 'price',
      width: 140,
      render: (_, record) =>
        record.discountPrice ? (
          <div>
            <span className="font-medium tabular-nums text-ink-primary dark:text-ink-primary-dark">{currency(record.discountPrice)}</span>
            <span className="ml-2 text-xs tabular-nums text-ink-muted line-through dark:text-ink-muted-dark">{currency(record.price)}</span>
          </div>
        ) : (
          <span className="tabular-nums">{currency(record.price)}</span>
        ),
    },
    {
      title: 'Stock',
      dataIndex: 'stock',
      width: 90,
      responsive: ['md'],
      sorter: (a, b) => a.stock - b.stock,
      render: (stock) => (
        <span className={`tabular-nums ${stock === 0 ? 'font-medium text-warning dark:text-warning-dark' : ''}`}>{stock}</span>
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
      confirm: { title: 'Delete this product?', description: 'It will stop showing in the catalog and cart, but past orders keep their own snapshot.' },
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
      searchPlaceholder="Search name or SKU..."
      searchValue={searchValue}
      onSearch={onSearch}
      filters={[
        { key: 'category', placeholder: 'Category', value: categoryFilter, onChange: onCategoryFilterChange, options: categoryOptions, showSearch: true },
        {
          key: 'status',
          placeholder: 'Status',
          value: statusFilter,
          onChange: onStatusFilterChange,
          options: [
            { label: 'Active', value: 'true' },
            { label: 'Inactive', value: 'false' },
          ],
        },
      ]}
      primaryAction={{ label: 'Add Product', icon: <PlusOutlined />, onClick: onAddProduct }}
      emptyState={
        <EmptyState
          icon={<AppstoreOutlined />}
          title="No products yet"
          description="Products you add will show up here, and become available in the customer cart once active."
          actionLabel="Add Product"
          onAction={onAddProduct}
        />
      }
    />
  );
};

ProductTable.propTypes = {
  data: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  pagination: PropTypes.object,
  onPaginationChange: PropTypes.func.isRequired,
  searchValue: PropTypes.string,
  onSearch: PropTypes.func.isRequired,
  categoryFilter: PropTypes.string,
  onCategoryFilterChange: PropTypes.func.isRequired,
  categoryOptions: PropTypes.array,
  statusFilter: PropTypes.string,
  onStatusFilterChange: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onToggleStatus: PropTypes.func.isRequired,
  onAddProduct: PropTypes.func.isRequired,
};

export default ProductTable;
