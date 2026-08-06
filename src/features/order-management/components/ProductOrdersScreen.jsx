import { useState } from 'react';
import { DatePicker } from 'antd';
import { PageHeader } from '@/components/ds';
import ProductOrderTable from './ProductOrderTable';
import UpdateStatusModal from './UpdateStatusModal';
import { useOrders } from '../hooks/useOrders';

const { RangePicker } = DatePicker;

const ProductOrdersScreen = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [search, setSearch] = useState(undefined);
  const [status, setStatus] = useState(undefined);
  const [dateRange, setDateRange] = useState(null);
  const [statusTarget, setStatusTarget] = useState(null);

  const { data, isLoading } = useOrders({
    type: 'product',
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
      <PageHeader breadcrumb={['Main Menu', 'Products', 'Orders']} title="Orders" subtitle="Product orders placed by customers, from checkout through delivery" />
      <ProductOrderTable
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
        onUpdateStatus={setStatusTarget}
      />
      <UpdateStatusModal open={Boolean(statusTarget)} order={statusTarget} onClose={() => setStatusTarget(null)} />
    </div>
  );
};

export default ProductOrdersScreen;
