import { useState } from 'react';
import { message, Modal, Input, Space, Button, Popconfirm } from 'antd';
import { CheckOutlined, CloseOutlined, TeamOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { PageHeader, StatCard, StatusBadge, DataTable, EmptyState } from '@/components/ds';
import {
  useVendorServiceRequests,
  useApproveVendorServiceRequest,
  useRejectVendorServiceRequest,
} from '../hooks/useVendorServiceRequests';

const STATUS_TONE = { pending: 'warning', approved: 'success', rejected: 'danger' };
const KYC_TONE = { verified: 'success', rejected: 'danger', pending_verification: 'warning' };

// Admin-only review queue: approve/reject vendor requests to offer a catalog Service.
// Both actions are only valid while status === 'pending' — the backend rejects
// otherwise with 409, surfaced here via the error message. Actions are conditional
// on row status (Approve/Reject vs. a static reviewed note), so this table defines
// its own fixed-right Actions column rather than going through DataTable's generic
// `actions` menu builder, which assumes a uniform action set per row.
const VendorServiceRequestsScreen = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [status, setStatus] = useState('pending');
  const [search, setSearch] = useState(undefined);
  const [rejectTarget, setRejectTarget] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');

  const { data, isLoading } = useVendorServiceRequests({ page, limit, status, search });
  const approveRequest = useApproveVendorServiceRequest();
  const rejectRequest = useRejectVendorServiceRequest();

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const pendingCount = items.filter((item) => item.status === 'pending').length;

  const handleApprove = async (record) => {
    try {
      await approveRequest.mutateAsync(record._id);
      message.success('Request approved');
    } catch (error) {
      message.error(error?.message || 'Could not approve request');
    }
  };

  const closeRejectModal = () => {
    setRejectTarget(null);
    setRejectionReason('');
  };

  const handleReject = async () => {
    if (rejectionReason.trim().length < 3) {
      message.error('Reason must be at least 3 characters');
      return;
    }
    try {
      await rejectRequest.mutateAsync({ id: rejectTarget._id, rejectionReason: rejectionReason.trim() });
      message.success('Request rejected');
      closeRejectModal();
    } catch (error) {
      message.error(error?.message || 'Could not reject request');
    }
  };

  const columns = [
    {
      title: 'Vendor',
      dataIndex: 'vendor',
      render: (vendor) => (
        <div className="min-w-0">
          <div className="truncate font-medium text-ink-primary dark:text-ink-primary-dark">
            {vendor?.firstName} {vendor?.lastName}
          </div>
          <div className="truncate text-xs text-ink-muted dark:text-ink-muted-dark">{vendor?.phoneNumber || vendor?.email}</div>
          {vendor?.kycStatus ? (
            <StatusBadge tone={KYC_TONE[vendor.kycStatus] ?? 'neutral'} label={`KYC: ${vendor.kycStatus.replace(/_/g, ' ')}`} />
          ) : null}
        </div>
      ),
    },
    {
      title: 'Requested',
      dataIndex: 'target',
      render: (target, record) => (
        <div className="min-w-0">
          <div className="truncate font-medium text-ink-primary dark:text-ink-primary-dark">{target?.name}</div>
          <div className="truncate text-xs text-ink-muted dark:text-ink-muted-dark capitalize">{record.targetType}</div>
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      width: 120,
      render: (statusValue) => <StatusBadge tone={STATUS_TONE[statusValue] ?? 'neutral'} label={statusValue} />,
    },
    {
      title: 'Requested',
      dataIndex: 'requestedAt',
      width: 140,
      responsive: ['md'],
      render: (date) => new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    },
    {
      title: '',
      key: '__actions',
      fixed: 'right',
      width: 200,
      render: (_, record) =>
        record.status === 'pending' ? (
          <Space>
            <Popconfirm title="Approve this request?" onConfirm={() => handleApprove(record)}>
              <Button size="small" type="primary" icon={<CheckOutlined />} loading={approveRequest.isPending}>
                Approve
              </Button>
            </Popconfirm>
            <Button size="small" danger icon={<CloseOutlined />} onClick={() => setRejectTarget(record)}>
              Reject
            </Button>
          </Space>
        ) : (
          <span className="text-xs text-ink-muted dark:text-ink-muted-dark">{record.status === 'rejected' ? record.rejectionReason : 'Reviewed'}</span>
        ),
    },
  ];

  return (
    <div>
      <PageHeader
        breadcrumb={['Main Menu', 'Vendor Service Requests']}
        title="Vendor Service Requests"
        subtitle="Vendors requesting approval to offer a catalog category or subcategory"
      />

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <StatCard icon={<TeamOutlined />} label="Total Requests" value={total} tone="brand" tag="Overview" caption="All requests" />
        <StatCard icon={<ClockCircleOutlined />} label="Pending" value={pendingCount} tone="warning" tag="Pending" caption="This page" />
      </div>

      <DataTable
        columns={columns}
        data={items}
        loading={isLoading}
        pagination={{ currentPage: page, total, limit }}
        onPaginationChange={({ page: newPage, limit: newLimit }) => {
          setPage(newPage);
          setLimit(newLimit);
        }}
        searchPlaceholder="Search by vendor name, phone, or email..."
        searchValue={search}
        onSearch={(value) => {
          setSearch(value);
          setPage(1);
        }}
        filters={[
          {
            key: 'status',
            placeholder: 'Status',
            value: status,
            onChange: (value) => {
              setStatus(value);
              setPage(1);
            },
            options: [
              { label: 'Pending', value: 'pending' },
              { label: 'Approved', value: 'approved' },
              { label: 'Rejected', value: 'rejected' },
              { label: 'All', value: undefined },
            ],
          },
        ]}
        emptyState={
          <EmptyState
            icon={<TeamOutlined />}
            title="No requests found"
            description="Vendor requests to offer a catalog category or subcategory will show up here for review."
          />
        }
      />

      <Modal
        title="Reject Request"
        open={!!rejectTarget}
        onCancel={closeRejectModal}
        onOk={handleReject}
        okText="Reject"
        okButtonProps={{ danger: true, loading: rejectRequest.isPending }}
      >
        <p className="text-sm text-ink-secondary dark:text-ink-secondary-dark mb-2">Reason (3-500 characters, shown to the vendor)</p>
        <Input.TextArea rows={3} value={rejectionReason} onChange={(e) => setRejectionReason(e.target.value)} maxLength={500} />
      </Modal>
    </div>
  );
};

export default VendorServiceRequestsScreen;
