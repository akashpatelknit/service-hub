import { useState } from 'react';
import { DatePicker } from 'antd';
import { PageHeader } from '@/components/ds';
import ServiceOrderTable from './ServiceOrderTable';
import UpdateStatusModal from './UpdateStatusModal';
import AssignVendorModal from './AssignVendorModal';
import { useOrders } from '../hooks/useOrders';

const { RangePicker } = DatePicker;

const ServiceOrdersScreen = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [search, setSearch] = useState(undefined);
  const [status, setStatus] = useState(undefined);
  const [dateRange, setDateRange] = useState(null);
  const [statusTarget, setStatusTarget] = useState(null);
  const [vendorTarget, setVendorTarget] = useState(null);

  const { data, isLoading } = useOrders({
    type: 'service',
    page,
    limit,
    search,
    status,
    dateFrom: dateRange?.[0]?.startOf('day').toISOString(),
    dateTo: dateRange?.[1]?.endOf('day').toISOString(),
  });

  const items = data?.items ?? [];
  const total = data?.total ?? 0;

  return (
    <div>
      <PageHeader
        breadcrumb={['Main Menu', 'Bookings']}
        title="Bookings"
        subtitle="Service orders placed by customers, from checkout through completion"
      />
      <ServiceOrderTable
        data={items}
        loading={isLoading}
        pagination={{ currentPage: page, total, limit }}
        onPaginationChange={({ page: p, limit: l }) => {
          setPage(p);
          setLimit(l);
        }}
        searchValue={search}
        onSearch={(value) => {
          setSearch(value);
          setPage(1);
        }}
        statusFilter={status}
        onStatusFilterChange={(value) => {
          setStatus(value);
          setPage(1);
        }}
        dateRangeFilter={
          <RangePicker
            value={dateRange}
            onChange={(value) => {
              setDateRange(value);
              setPage(1);
            }}
            className="w-full sm:w-auto"
          />
        }
        onAssignVendor={setVendorTarget}
        onUpdateStatus={setStatusTarget}
      />
      <UpdateStatusModal open={Boolean(statusTarget)} order={statusTarget} onClose={() => setStatusTarget(null)} />
      <AssignVendorModal open={Boolean(vendorTarget)} order={vendorTarget} onClose={() => setVendorTarget(null)} />
    </div>
  );
};

export default ServiceOrdersScreen;
