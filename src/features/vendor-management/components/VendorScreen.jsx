import { useState } from 'react';
import { message } from 'antd';
import { PageHeader } from '@/components/ds';
import ConfirmActionModal from '../../customer-management/components/ConfirmActionModal';
import VendorTable from './VendorTable';
import { useVendors, useUpdateVendorStatus } from '../hooks/useVendors';

const vendorName = (record) => record?.fullName || 'this vendor';

const CONFIRM_COPY = {
  blocked: (name) => ({
    title: 'Block vendor?',
    description: `Block ${name}? They won't be able to log in or receive new job assignments until unblocked.`,
  }),
  suspended: (name) => ({
    title: 'Suspend vendor?',
    description: `Suspend ${name}? They can still log in, but won't receive new job assignments until reactivated.`,
  }),
};

const VendorScreen = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [search, setSearch] = useState(undefined);
  const [statusFilter, setStatusFilter] = useState(undefined);
  const [pendingAction, setPendingAction] = useState(undefined); // { record, action }

  const { data, isLoading } = useVendors({ page, limit, search, status: statusFilter });
  const updateStatus = useUpdateVendorStatus();

  const items = data?.items ?? [];
  const total = data?.total ?? 0;

  const closeConfirm = () => setPendingAction(undefined);

  const applyStatus = async (record, action) => {
    try {
      await updateStatus.mutateAsync({ id: record._id, status: action.targetStatus });
      message.success(`${vendorName(record)} is now ${action.targetStatus}`);
    } catch (error) {
      message.error(error?.message || 'Could not update vendor status');
    }
  };

  const handleStatusAction = (record, action) => {
    if (action.danger) {
      setPendingAction({ record, action });
    } else {
      applyStatus(record, action);
    }
  };

  const handleConfirm = async () => {
    if (!pendingAction) return;
    await applyStatus(pendingAction.record, pendingAction.action);
    closeConfirm();
  };

  // Always resolve to a defined {title, description} pair — ConfirmActionModal's
  // props are required, and the modal stays mounted (just closed) between actions,
  // so a null/undefined fallback here would fail PropTypes on every render.
  const confirmCopy = pendingAction
    ? CONFIRM_COPY[pendingAction.action.targetStatus](vendorName(pendingAction.record))
    : { title: '', description: '' };

  return (
    <div>
      <PageHeader breadcrumb={['Main Menu', 'Vendors']} title="Vendors" subtitle="View and manage registered vendors" />

      <VendorTable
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
        onStatusAction={handleStatusAction}
      />

      <ConfirmActionModal
        open={Boolean(pendingAction)}
        title={confirmCopy.title}
        description={confirmCopy.description}
        confirmLabel={pendingAction?.action.label ?? ''}
        confirmVariant="primary"
        danger
        loading={updateStatus.isPending}
        onConfirm={handleConfirm}
        onCancel={closeConfirm}
      />
    </div>
  );
};

export default VendorScreen;
