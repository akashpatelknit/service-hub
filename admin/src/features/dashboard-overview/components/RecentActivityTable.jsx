import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { DataTable, StatusBadge } from '@/components/ds';
import { serviceOrderStatusMeta, productOrderStatusMeta } from '@/features/order-management/constants/orderStatus';

const statusMetaFor = (orderType, status) => (orderType === 'product' ? productOrderStatusMeta(status) : serviceOrderStatusMeta(status));

const RecentActivityTable = ({ items, loading }) => {
  const navigate = useNavigate();

  const columns = [
    {
      title: 'Order Number',
      dataIndex: 'orderNumber',
      render: (value, record) => (
        <button
          type="button"
          onClick={() => navigate(record.orderType === 'product' ? `/orders/${record.id}` : `/bookings/${record.id}`)}
          className="font-semibold text-primary hover:underline dark:text-primary-dark"
        >
          {value}
        </button>
      ),
    },
    { title: 'Customer', dataIndex: 'customerName' },
    {
      title: 'Type',
      dataIndex: 'orderType',
      responsive: ['md'],
      render: (value) => <span className="capitalize">{value}</span>,
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      render: (value) => <span className="tabular-nums">₹{Number(value || 0).toLocaleString('en-IN')}</span>,
    },
    {
      title: 'Status',
      key: 'status',
      render: (_, record) => {
        const { tone, label } = statusMetaFor(record.orderType, record.status);
        return <StatusBadge tone={tone} label={label} />;
      },
    },
    {
      title: 'Placed',
      dataIndex: 'createdAt',
      responsive: ['lg'],
      render: (value) => dayjs(value).format('MMM D, h:mm A'),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={items ?? []}
      loading={loading}
      rowKey="id"
      emptyTitle="No recent activity"
      emptyDescription="New bookings and orders will show up here."
    />
  );
};

RecentActivityTable.propTypes = {
  items: PropTypes.array,
  loading: PropTypes.bool,
};

export default RecentActivityTable;
