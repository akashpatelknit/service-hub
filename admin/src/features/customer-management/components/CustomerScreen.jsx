import { useState } from 'react';
import { message } from 'antd';
import { PageHeader } from '@/components/ds';
import CustomerTable from './CustomerTable';
import ConfirmActionModal from './ConfirmActionModal';
import { useCustomers, useBlockCustomer, useDeactivateCustomer } from '../hooks/useCustomers';

const STATUS_FILTER_PARAMS = {
  active: { isActive: 'true', isBlocked: 'false' },
  inactive: { isActive: 'false' },
  blocked: { isBlocked: 'true' },
};

const customerName = (record) => [record?.firstName, record?.lastName].filter(Boolean).join(' ') || 'this customer';

const CustomerScreen = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [search, setSearch] = useState(undefined);
  const [statusFilter, setStatusFilter] = useState(undefined);
  const [pendingAction, setPendingAction] = useState(undefined); // { type: 'block' | 'deactivate', record }

  const { data, isLoading } = useCustomers({ page, limit, search, ...STATUS_FILTER_PARAMS[statusFilter] });
  const blockCustomer = useBlockCustomer();
  const deactivateCustomer = useDeactivateCustomer();

  const items = data?.items ?? [];
  const total = data?.total ?? 0;

  const closeConfirm = () => setPendingAction(undefined);

  const handleUnblock = async (record) => {
    try {
      await blockCustomer.mutateAsync({ id: record._id, isBlocked: false });
      message.success(`${customerName(record)} unblocked`);
    } catch (error) {
      message.error(error?.message || 'Could not unblock customer');
    }
  };

  const handleActivate = async (record) => {
    try {
      await deactivateCustomer.mutateAsync({ id: record._id, isActive: true });
      message.success(`${customerName(record)} activated`);
    } catch (error) {
      message.error(error?.message || 'Could not activate customer');
    }
  };

  const handleConfirm = async () => {
    if (!pendingAction) return;
    const { type, record } = pendingAction;
    try {
      if (type === 'block') {
        await blockCustomer.mutateAsync({ id: record._id, isBlocked: true });
        message.success(`${customerName(record)} blocked`);
      } else {
        await deactivateCustomer.mutateAsync({ id: record._id, isActive: false });
        message.success(`${customerName(record)} deactivated`);
      }
      closeConfirm();
    } catch (error) {
      message.error(error?.message || 'Something went wrong');
    }
  };

  return (
    <div>
      <PageHeader breadcrumb={['Main Menu', 'Users']} title="Customers" subtitle="View and manage registered customers" />

      <CustomerTable
        data={items}
        loading={isLoading}
        pagination={{ currentPage: page, total, limit }}
        onPaginationChange={({ page: newPage, limit: newLimit }) => {
          setPage(newPage);
          setLimit(newLimit);
        }}
        searchValue={search}
        onSearch={(value) => {
          setSearch(value);
          setPage(1);
        }}
        statusFilter={statusFilter}
        onStatusFilterChange={(value) => {
          setStatusFilter(value);
          setPage(1);
        }}
        onBlockRequest={(record) => setPendingAction({ type: 'block', record })}
        onUnblock={handleUnblock}
        onDeactivateRequest={(record) => setPendingAction({ type: 'deactivate', record })}
        onActivate={handleActivate}
      />

      <ConfirmActionModal
        open={Boolean(pendingAction)}
        title={pendingAction?.type === 'block' ? 'Block customer?' : 'Deactivate customer?'}
        description={
          pendingAction?.type === 'block'
            ? `Block ${customerName(pendingAction?.record)}? They won't be able to log in or place new orders until unblocked.`
            : `Deactivate ${customerName(pendingAction?.record)}? They won't be able to log in or place new orders until reactivated.`
        }
        confirmLabel={pendingAction?.type === 'block' ? 'Block' : 'Deactivate'}
        confirmVariant={pendingAction?.type === 'block' ? 'primary' : 'secondary'}
        danger={pendingAction?.type === 'block'}
        loading={blockCustomer.isPending || deactivateCustomer.isPending}
        onConfirm={handleConfirm}
        onCancel={closeConfirm}
      />
    </div>
  );
};

export default CustomerScreen;
