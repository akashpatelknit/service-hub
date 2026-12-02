import PropTypes from 'prop-types';
import { Avatar, Tooltip } from 'antd';
import { useNavigate } from 'react-router-dom';
import { EyeOutlined } from '@ant-design/icons';
import { DataTable, StatusBadge, getTone } from '@/components/ds';
import { vendorStatusMeta, vendorStatusActions, VENDOR_STATUS_OPTIONS } from '../constants/vendorStatus';

const initials = (record) => `${record.firstName?.[0] ?? ''}${record.lastName?.[0] ?? ''}`.toUpperCase() || 'V';

// Single dot + tooltip rather than two raw isOnline/isAvailable booleans as separate
// columns — the schema cleanup collapsed vendor status into fewer, meaningful fields;
// this keeps the UI from re-introducing that same fussiness one layer up.
const availabilityMeta = (record) => {
  if (record.isOnline && record.isAvailable) return { tone: 'success', label: 'Online & available' };
  if (record.isOnline) return { tone: 'warning', label: 'Online, unavailable' };
  return { tone: 'neutral', label: 'Offline' };
};

const VendorTable = ({ data, loading, pagination, onPaginationChange, searchValue, onSearch, statusFilter, onStatusFilterChange, onStatusAction }) => {
  const navigate = useNavigate();

  const columns = [
    {
      title: 'Vendor',
      dataIndex: 'firstName',
      render: (_, record) => (
        <div className="flex min-w-0 items-center gap-3">
          <Avatar src={record.avatar} size={36} className="shrink-0 bg-primary-subtle text-primary dark:bg-primary-dark-subtle dark:text-primary-dark">
            {!record.avatar && initials(record)}
          </Avatar>
          <div className="min-w-0">
            <div className="truncate font-medium text-ink-primary dark:text-ink-primary-dark">{record.fullName || 'Unnamed'}</div>
            <div className="truncate text-xs text-ink-muted dark:text-ink-muted-dark">{record.phoneNumber}</div>
          </div>
        </div>
      ),
    },
    { title: 'Email', dataIndex: 'email', responsive: ['tablet'], render: (v) => v || '—' },
    {
      title: 'Service Radius',
      dataIndex: 'serviceRadius',
      width: 130,
      responsive: ['md'],
      render: (v) => (v ? `${v} km` : '—'),
    },
    {
      title: 'Availability',
      key: 'availability',
      width: 110,
      render: (_, record) => {
        const { tone, label } = availabilityMeta(record);
        return (
          <Tooltip title={label}>
            <span className={`inline-block h-2.5 w-2.5 rounded-full ${getTone(tone).dot}`} />
          </Tooltip>
        );
      },
    },
    {
      title: 'Approved Services',
      dataIndex: 'approvedServiceCount',
      width: 150,
      responsive: ['md'],
      render: (v) => `${v ?? 0} service${v === 1 ? '' : 's'}`,
    },
    {
      title: 'Status',
      key: 'status',
      width: 110,
      render: (_, record) => {
        const { tone, label } = vendorStatusMeta(record.status);
        return <StatusBadge tone={tone} label={label} />;
      },
    },
  ];

  const rowActions = (record) => [
    { key: 'view', label: 'View Profile', icon: <EyeOutlined />, onClick: () => navigate(`/vendor/${record._id}`) },
    ...vendorStatusActions(record.status).map((action) => ({
      key: action.targetStatus,
      label: action.label,
      danger: action.danger,
      onClick: () => onStatusAction(record, action),
    })),
  ];

  return (
    <DataTable
      columns={columns}
      data={data}
      loading={loading}
      actions={rowActions}
      pagination={pagination}
      onPaginationChange={onPaginationChange}
      searchPlaceholder="Search by name, phone, or email..."
      searchValue={searchValue}
      onSearch={onSearch}
      filters={[
        {
          key: 'status',
          placeholder: 'Filter by status',
          value: statusFilter,
          onChange: onStatusFilterChange,
          options: VENDOR_STATUS_OPTIONS,
        },
      ]}
      emptyTitle="No vendors yet"
    />
  );
};

VendorTable.propTypes = {
  data: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  pagination: PropTypes.object,
  onPaginationChange: PropTypes.func.isRequired,
  searchValue: PropTypes.string,
  onSearch: PropTypes.func.isRequired,
  statusFilter: PropTypes.string,
  onStatusFilterChange: PropTypes.func.isRequired,
  onStatusAction: PropTypes.func.isRequired,
};

export default VendorTable;
