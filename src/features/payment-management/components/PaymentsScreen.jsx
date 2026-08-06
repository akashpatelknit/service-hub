import { useState } from 'react';
import { DatePicker } from 'antd';
import { PageHeader } from '@/components/ds';
import PaymentTable from './PaymentTable';
import RefundModal from './RefundModal';
import { usePayments } from '../hooks/usePayments';

const { RangePicker } = DatePicker;

const PaymentsScreen = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [search, setSearch] = useState(undefined);
  const [status, setStatus] = useState(undefined);
  const [dateRange, setDateRange] = useState(null);
  const [refundTarget, setRefundTarget] = useState(null);

  const { data, isLoading } = usePayments({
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
        breadcrumb={['Main Menu', 'Finance', 'Payments']}
        title="Payments"
        subtitle="One row per checkout transaction — reconciles ServiceOrder and ProductOrder pairs sharing a single payment"
      />
      <PaymentTable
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
        onRefund={setRefundTarget}
      />
      <RefundModal open={Boolean(refundTarget)} payment={refundTarget} onClose={() => setRefundTarget(null)} />
    </div>
  );
};

export default PaymentsScreen;
