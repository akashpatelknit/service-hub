import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { EyeOutlined, SyncOutlined } from '@ant-design/icons';
import { DataTable, StatusBadge } from '@/components/ds';
import { productOrderStatusMeta, shippingStatusMeta, PRODUCT_ORDER_STATUS_OPTIONS } from '../constants/orderStatus';

const ProductOrderTable = ({
  data,
  loading,
  pagination,
  onPaginationChange,
  searchValue,
  onSearch,
  statusFilter,
  onStatusFilterChange,
  dateRangeFilter,
  onUpdateStatus,
}) => {
  const navigate = useNavigate();

  const columns = [
    {
      title: 'Order Number',
      dataIndex: 'orderNumber',
      render: (value, record) => (
        <button
          type="button"
          onClick={() => navigate(`/orders/${record._id}`)}
          className="font-semibold text-primary hover:underline dark:text-primary-dark"
        >
          {value}
        </button>
      ),
    },
    {
      title: 'Customer',
      key: 'customer',
      render: (_, record) => (
        <div className="min-w-0">
          <div className="truncate font-medium text-ink-primary dark:text-ink-primary-dark">
            {[record.user?.firstName, record.user?.lastName].filter(Boolean).join(' ') || 'Unknown'}
          </div>
          <div className="truncate text-xs text-ink-muted dark:text-ink-muted-dark">{record.user?.phoneNumber || '—'}</div>
        </div>
      ),
    },
    {
      title: 'Product(s)',
      key: 'products',
      responsive: ['md'],
      render: (_, record) => {
        const items = record.items || [];
        return (
          <div className="min-w-0">
            <div className="truncate text-ink-primary dark:text-ink-primary-dark">{items[0]?.productNameSnapshot || '—'}</div>
            {items.length > 1 && <div className="text-xs text-ink-muted dark:text-ink-muted-dark">+{items.length - 1} more</div>}
          </div>
        );
      },
    },
    {
      title: 'Tracking ID',
      dataIndex: 'trackingId',
      responsive: ['md'],
      render: (value) => value || <span className="text-ink-muted dark:text-ink-muted-dark">—</span>,
    },
    {
      title: 'Shipping Status',
      key: 'shippingStatus',
      responsive: ['lg'],
      render: (_, record) => {
        const { tone, label } = shippingStatusMeta(record.shippingStatus);
        return <StatusBadge tone={tone} label={label} />;
      },
    },
    {
      title: 'Amount',
      dataIndex: 'totalAmount',
      width: 110,
      render: (value) => <span className="tabular-nums">₹{Number(value || 0).toLocaleString('en-IN')}</span>,
    },
    {
      title: 'Status',
      key: 'status',
      width: 130,
      render: (_, record) => {
        const { tone, label } = productOrderStatusMeta(record.status);
        return <StatusBadge tone={tone} label={label} />;
      },
    },
  ];

  const rowActions = (record) =>
    [
      { key: 'view', label: 'View Details', icon: <EyeOutlined />, onClick: () => navigate(`/orders/${record._id}`) },
      record.allowedNextStatuses?.length > 0 && {
        key: 'update-status',
        label: 'Update Status',
        icon: <SyncOutlined />,
        onClick: () => onUpdateStatus(record),
      },
    ].filter(Boolean);

  return (
    <DataTable
      columns={columns}
      data={data}
      loading={loading}
      rowKey="_id"
      actions={rowActions}
      pagination={pagination}
      onPaginationChange={onPaginationChange}
      searchPlaceholder="Search order number or customer..."
      searchValue={searchValue}
      onSearch={onSearch}
      filters={[
        { key: 'status', placeholder: 'Status', value: statusFilter, onChange: onStatusFilterChange, options: PRODUCT_ORDER_STATUS_OPTIONS },
      ]}
      toolbarExtra={dateRangeFilter}
      emptyTitle="No product orders yet"
      emptyDescription="Product orders placed by customers will show up here."
    />
  );
};

ProductOrderTable.propTypes = {
  data: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  pagination: PropTypes.object,
  onPaginationChange: PropTypes.func.isRequired,
  searchValue: PropTypes.string,
  onSearch: PropTypes.func.isRequired,
  statusFilter: PropTypes.string,
  onStatusFilterChange: PropTypes.func.isRequired,
  dateRangeFilter: PropTypes.node,
  onUpdateStatus: PropTypes.func.isRequired,
};

export default ProductOrderTable;
