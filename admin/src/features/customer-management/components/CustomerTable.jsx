import PropTypes from 'prop-types';
import { Avatar } from 'antd';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { EyeOutlined } from '@ant-design/icons';
import { DataTable, StatusBadge } from '@/components/ds';

const initials = (record) => `${record.firstName?.[0] ?? ''}${record.lastName?.[0] ?? ''}`.toUpperCase() || 'U';

// tone/label for the 3-state status — StatusBadge already takes an arbitrary
// tone + label pair, so "blocked" just needs its own tone/label mapping here
// rather than a component change.
const statusFor = (record) => {
  if (record.isBlocked) return { tone: 'danger', label: 'Blocked' };
  if (!record.isActive) return { tone: 'neutral', label: 'Inactive' };
  return { tone: 'success', label: 'Active' };
};

const CustomerTable = ({
  data,
  loading,
  pagination,
  onPaginationChange,
  searchValue,
  onSearch,
  statusFilter,
  onStatusFilterChange,
  onBlockRequest,
  onUnblock,
  onDeactivateRequest,
  onActivate,
}) => {
  const navigate = useNavigate();

  const columns = [
    {
      title: 'Customer',
      dataIndex: 'firstName',
      render: (_, record) => (
        <div className="flex min-w-0 items-center gap-3">
          <Avatar src={record.avatar?.url} size={36} className="shrink-0 bg-primary-subtle text-primary dark:bg-primary-dark-subtle dark:text-primary-dark">
            {!record.avatar?.url && initials(record)}
          </Avatar>
          <div className="min-w-0">
            <div className="truncate font-medium text-ink-primary dark:text-ink-primary-dark">
              {[record.firstName, record.lastName].filter(Boolean).join(' ') || 'Unnamed'}
            </div>
            <div className="truncate text-xs text-ink-muted dark:text-ink-muted-dark">{record.email}</div>
          </div>
        </div>
      ),
    },
    { title: 'Phone', dataIndex: 'phoneNumber', width: 150, responsive: ['tablet'], render: (v) => v || '—' },
    {
      title: 'Joined',
      dataIndex: 'createdAt',
      width: 130,
      responsive: ['md'],
      render: (v) => (v ? dayjs(v).format('MMM D, YYYY') : '—'),
    },
    {
      title: 'Status',
      key: 'status',
      width: 110,
      render: (_, record) => {
        const { tone, label } = statusFor(record);
        return <StatusBadge tone={tone} label={label} />;
      },
    },
  ];

  const rowActions = (record) => [
    { key: 'view', label: 'View Profile', icon: <EyeOutlined />, onClick: () => navigate(`/users/${record._id}`) },
    record.isBlocked
      ? { key: 'unblock', label: 'Unblock', onClick: () => onUnblock(record) }
      : { key: 'block', label: 'Block', danger: true, onClick: () => onBlockRequest(record) },
    record.isActive
      ? { key: 'deactivate', label: 'Deactivate', onClick: () => onDeactivateRequest(record) }
      : { key: 'activate', label: 'Activate', onClick: () => onActivate(record) },
  ];

  return (
    <DataTable
      columns={columns}
      data={data}
      loading={loading}
      actions={rowActions}
      pagination={pagination}
      onPaginationChange={onPaginationChange}
      searchPlaceholder="Search by name or email..."
      searchValue={searchValue}
      onSearch={onSearch}
      filters={[
        {
          key: 'status',
          placeholder: 'Filter by status',
          value: statusFilter,
          onChange: onStatusFilterChange,
          options: [
            { label: 'Active', value: 'active' },
            { label: 'Inactive', value: 'inactive' },
            { label: 'Blocked', value: 'blocked' },
          ],
        },
      ]}
      emptyTitle="No customers yet"
    />
  );
};

CustomerTable.propTypes = {
  data: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  pagination: PropTypes.object,
  onPaginationChange: PropTypes.func.isRequired,
  searchValue: PropTypes.string,
  onSearch: PropTypes.func.isRequired,
  statusFilter: PropTypes.string,
  onStatusFilterChange: PropTypes.func.isRequired,
  onBlockRequest: PropTypes.func.isRequired,
  onUnblock: PropTypes.func.isRequired,
  onDeactivateRequest: PropTypes.func.isRequired,
  onActivate: PropTypes.func.isRequired,
};

export default CustomerTable;
