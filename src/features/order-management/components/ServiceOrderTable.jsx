import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { EyeOutlined, UserAddOutlined, SyncOutlined } from '@ant-design/icons';
import { DataTable, StatusBadge } from '@/components/ds';
import { serviceOrderStatusMeta, SERVICE_ORDER_STATUS_OPTIONS } from '../constants/orderStatus';

const ServiceOrderTable = ({
  data,
  loading,
  pagination,
  onPaginationChange,
  searchValue,
  onSearch,
  statusFilter,
  onStatusFilterChange,
  dateRangeFilter,
  onAssignVendor,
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
          onClick={() => navigate(`/bookings/${record._id}`)}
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
      title: 'Service(s)',
      key: 'services',
      responsive: ['md'],
      render: (_, record) => {
        const items = record.items || [];
        return (
          <div className="min-w-0">
            <div className="truncate text-ink-primary dark:text-ink-primary-dark">{items[0]?.serviceNameSnapshot || '—'}</div>
            {items.length > 1 && <div className="text-xs text-ink-muted dark:text-ink-muted-dark">+{items.length - 1} more</div>}
          </div>
        );
      },
    },
    {
      title: 'Scheduled',
      key: 'scheduled',
      responsive: ['md'],
      render: (_, record) => (
        <div>
          <div className="text-ink-primary dark:text-ink-primary-dark">
            {record.scheduledDate ? dayjs(record.scheduledDate).format('MMM D, YYYY') : '—'}
          </div>
          <div className="text-xs text-ink-muted dark:text-ink-muted-dark">{record.scheduledSlot || '—'}</div>
        </div>
      ),
    },
    {
      title: 'Assigned Vendor',
      key: 'assignedVendor',
      responsive: ['lg'],
      render: (_, record) =>
        record.assignedVendor ? (
          <span className="text-ink-primary dark:text-ink-primary-dark">
            {[record.assignedVendor.firstName, record.assignedVendor.lastName].filter(Boolean).join(' ')}
          </span>
        ) : (
          <span className="font-medium text-warning dark:text-warning-dark">Unassigned</span>
        ),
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
        const { tone, label } = serviceOrderStatusMeta(record.status);
        return <StatusBadge tone={tone} label={label} />;
      },
    },
  ];

  const rowActions = (record) =>
    [
      { key: 'view', label: 'View Details', icon: <EyeOutlined />, onClick: () => navigate(`/bookings/${record._id}`) },
      record.allowedNextStatuses?.includes('assigned') && {
        key: 'assign-vendor',
        label: 'Assign Vendor',
        icon: <UserAddOutlined />,
        onClick: () => onAssignVendor(record),
      },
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
        { key: 'status', placeholder: 'Status', value: statusFilter, onChange: onStatusFilterChange, options: SERVICE_ORDER_STATUS_OPTIONS },
      ]}
      toolbarExtra={dateRangeFilter}
      emptyTitle="No bookings yet"
      emptyDescription="Service bookings placed by customers will show up here."
    />
  );
};

ServiceOrderTable.propTypes = {
  data: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  pagination: PropTypes.object,
  onPaginationChange: PropTypes.func.isRequired,
  searchValue: PropTypes.string,
  onSearch: PropTypes.func.isRequired,
  statusFilter: PropTypes.string,
  onStatusFilterChange: PropTypes.func.isRequired,
  dateRangeFilter: PropTypes.node,
  onAssignVendor: PropTypes.func.isRequired,
  onUpdateStatus: PropTypes.func.isRequired,
};

export default ServiceOrderTable;
