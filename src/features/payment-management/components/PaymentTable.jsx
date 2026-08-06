import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { EyeOutlined, RollbackOutlined, DollarOutlined } from '@ant-design/icons';
import { DataTable, StatusBadge, EmptyState } from '@/components/ds';
import { paymentStatusMeta, serviceOrderStatusMeta, productOrderStatusMeta, PAYMENT_STATUS_OPTIONS } from '@/features/order-management/constants/orderStatus';

const currency = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`;

const orderDetailPath = (order) => (order.orderType === 'service' ? `/bookings/${order._id}` : `/orders/${order._id}`);
const orderStatusMeta = (order) => (order.orderType === 'service' ? serviceOrderStatusMeta(order.status) : productOrderStatusMeta(order.status));

const PaymentTable = ({
  data,
  loading,
  pagination,
  onPaginationChange,
  searchValue,
  onSearch,
  statusFilter,
  onStatusFilterChange,
  dateRangeFilter,
  onRefund,
}) => {
  const navigate = useNavigate();

  const columns = [
    {
      title: 'Payment ID',
      dataIndex: 'gatewayOrderId',
      render: (value, record) => (
        <button
          type="button"
          onClick={() => navigate(`/payments/${record._id}`)}
          className="font-semibold text-primary hover:underline dark:text-primary-dark"
        >
          {value || record._id}
        </button>
      ),
    },
    {
      title: 'Customer',
      key: 'customer',
      render: (_, record) => (
        <div className="min-w-0">
          <div className="truncate font-medium text-ink-primary dark:text-ink-primary-dark">
            {[record.customer?.firstName, record.customer?.lastName].filter(Boolean).join(' ') || 'Unknown'}
          </div>
          <div className="truncate text-xs text-ink-muted dark:text-ink-muted-dark">{record.customer?.phoneNumber || '—'}</div>
        </div>
      ),
    },
    {
      title: 'Linked Order(s)',
      key: 'linkedOrders',
      responsive: ['md'],
      render: (_, record) => (
        <div className="flex flex-wrap gap-1">
          {(record.linkedOrders || []).map((order) => {
            const meta = orderStatusMeta(order);
            return (
              <button
                key={order._id}
                type="button"
                onClick={() => navigate(orderDetailPath(order))}
                className="inline-flex items-center gap-1 rounded-pill border border-line bg-surface-sunken px-2 py-0.5 text-xs font-medium text-ink-secondary transition-theme hover:border-primary hover:text-primary dark:border-line-dark dark:bg-surface-dark-sunken dark:text-ink-secondary-dark dark:hover:border-primary-dark dark:hover:text-primary-dark"
                title={`${order.orderType === 'service' ? 'Booking' : 'Order'} — ${meta.label}`}
              >
                {order.orderNumber}
              </button>
            );
          })}
        </div>
      ),
    },
    {
      title: 'Method',
      dataIndex: 'method',
      width: 110,
      responsive: ['lg'],
      render: (value) => (value ? <span className="capitalize">{value}</span> : <span className="text-ink-muted dark:text-ink-muted-dark">—</span>),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      width: 120,
      render: (value) => <span className="tabular-nums">{currency(value)}</span>,
    },
    {
      title: 'Status',
      key: 'status',
      width: 120,
      render: (_, record) => {
        const { tone, label } = paymentStatusMeta(record.status);
        return <StatusBadge tone={tone} label={label} />;
      },
    },
    {
      title: 'Date',
      dataIndex: 'createdAt',
      width: 140,
      responsive: ['lg'],
      render: (value) => (value ? dayjs(value).format('MMM D, YYYY') : '—'),
    },
  ];

  const rowActions = (record) =>
    [
      { key: 'view', label: 'View Details', icon: <EyeOutlined />, onClick: () => navigate(`/payments/${record._id}`) },
      record.status === 'paid' && {
        key: 'refund',
        label: 'Initiate Refund',
        icon: <RollbackOutlined />,
        onClick: () => onRefund(record),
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
      searchPlaceholder="Search payment ID or customer..."
      searchValue={searchValue}
      onSearch={onSearch}
      filters={[{ key: 'status', placeholder: 'Status', value: statusFilter, onChange: onStatusFilterChange, options: PAYMENT_STATUS_OPTIONS }]}
      toolbarExtra={dateRangeFilter}
      emptyState={<EmptyState icon={<DollarOutlined />} title="No payments yet" description="Payments from customer checkouts will show up here." />}
    />
  );
};

PaymentTable.propTypes = {
  data: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  pagination: PropTypes.object,
  onPaginationChange: PropTypes.func.isRequired,
  searchValue: PropTypes.string,
  onSearch: PropTypes.func.isRequired,
  statusFilter: PropTypes.string,
  onStatusFilterChange: PropTypes.func.isRequired,
  dateRangeFilter: PropTypes.node,
  onRefund: PropTypes.func.isRequired,
};

export default PaymentTable;
