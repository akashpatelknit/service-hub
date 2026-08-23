import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Modal, Avatar, Skeleton, message } from 'antd';
import { StarFilled, EnvironmentOutlined, ReloadOutlined } from '@ant-design/icons';
import { Button, StatusBadge, EmptyState } from '@/components/ds';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { useAssignVendor } from '../hooks/useOrders';
import { useVendorCandidates } from '../hooks/useVendorCandidates';

const REASON_MESSAGES = {
  'no-vendors-in-range': {
    title: 'No vendors in range',
    description: "No vendors are available near this order's location yet.",
  },
  'all-unavailable': {
    title: 'No vendors available',
    description: 'No vendors are currently online and available in this area.',
  },
  'no-approved-service-mapping': {
    title: 'No approved vendors for this service',
    description: 'No vendors are approved for this service in this area yet.',
  },
  'no-approved-kyc': {
    title: 'No KYC-verified vendors',
    description: 'No vendors with verified KYC are available for this service in this area yet.',
  },
};
const FALLBACK_REASON = { title: 'No vendors found', description: 'No eligible vendors were found for this order.' };

const initials = (fullName) =>
  (fullName || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase() || 'V';

const workloadLabel = (count) => (count > 0 ? `${count} active job${count === 1 ? '' : 's'}` : 'No active jobs');

// Assigning a vendor also moves the order confirmed -> assigned server-side (see
// ServiceOrderService.assignVendor on the backend) — this modal only ever calls the
// one endpoint, it never issues a separate status-update request.
const AssignVendorModal = ({ open, order, onClose }) => {
  const { isMobile } = useBreakpoint();
  const [step, setStep] = useState('list'); // 'list' | 'confirm'
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [assignError, setAssignError] = useState(null);

  const { data, isLoading, refetch } = useVendorCandidates(order?._id, open);
  const { mutate, isPending } = useAssignVendor();

  useEffect(() => {
    if (open) {
      setStep('list');
      setSelectedCandidate(null);
      setAssignError(null);
    }
  }, [open]);

  if (!order) return null;

  const rawCandidates = data?.candidates ?? [];
  const hasScores = rawCandidates.length > 0 && rawCandidates.every((c) => typeof c.recommendationScore === 'number');
  const candidates = hasScores ? rawCandidates : [...rawCandidates].sort((a, b) => a.distanceKm - b.distanceKm);
  const reasonCode = data?.reasonCode;

  const handleSelect = (candidate) => {
    setAssignError(null);
    setSelectedCandidate(candidate);
    setStep('confirm');
  };

  const handleBackToList = () => {
    setAssignError(null);
    setSelectedCandidate(null);
    setStep('list');
  };

  const handleRefresh = () => {
    setAssignError(null);
    setSelectedCandidate(null);
    setStep('list');
    refetch();
  };

  const handleConfirm = () => {
    if (!selectedCandidate) return;
    mutate(
      { id: order._id, vendorId: selectedCandidate.vendorId },
      {
        onSuccess: () => {
          message.success(`Vendor assigned to ${order.orderNumber}`);
          onClose();
        },
        onError: (error) => {
          if (error?.status === 409) {
            setAssignError(error.message || 'This vendor is no longer available — refresh the list and try again.');
          } else {
            message.error(error?.message || 'Failed to assign vendor');
          }
        },
      }
    );
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      closable={!isMobile}
      centered={!isMobile}
      width={isMobile ? '100%' : 480}
      style={isMobile ? { top: 0, maxWidth: '100%', paddingBottom: 0 } : undefined}
      className={isMobile ? '!m-0 !h-dvh !max-w-full [&_.ant-modal-content]:!h-dvh [&_.ant-modal-content]:!rounded-none' : undefined}
      title={`Assign Vendor — ${order.orderNumber}`}
      destroyOnClose
      styles={{ content: { padding: 24 }, header: { marginBottom: 16 }, body: { padding: 0 } }}
    >
      {isLoading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-md border border-line p-3 dark:border-line-dark">
              <Skeleton active avatar paragraph={{ rows: 2 }} />
            </div>
          ))}
        </div>
      ) : reasonCode || candidates.length === 0 ? (
        <EmptyState
          title={(REASON_MESSAGES[reasonCode] || FALLBACK_REASON).title}
          description={(REASON_MESSAGES[reasonCode] || FALLBACK_REASON).description}
        />
      ) : step === 'confirm' ? (
        <div>
          <p className="mb-6 text-sm text-ink-secondary dark:text-ink-secondary-dark">
            Assign <span className="font-medium text-ink-primary dark:text-ink-primary-dark">{selectedCandidate.fullName}</span> to this
            order? This will move the order to{' '}
            <span className="font-medium text-ink-primary dark:text-ink-primary-dark">Assigned</span>.
          </p>

          {assignError && (
            <div className="mb-4 rounded-md border border-danger bg-danger-subtle p-3 text-sm text-danger dark:border-danger-dark dark:bg-danger-dark-subtle dark:text-danger-dark">
              <p className="mb-2">{assignError}</p>
              <Button variant="tertiary" tone="danger" icon={<ReloadOutlined />} onClick={handleRefresh}>
                Refresh candidate list
              </Button>
            </div>
          )}

          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={handleBackToList} disabled={isPending}>
              Cancel
            </Button>
            <Button variant="primary" loading={isPending} onClick={handleConfirm}>
              Confirm
            </Button>
          </div>
        </div>
      ) : (
        <div className="max-h-[60vh] space-y-3 overflow-y-auto pr-1">
          {candidates.map((candidate) => (
            <div
              key={candidate.vendorId}
              className={`rounded-md border p-3 transition-theme ${
                hasScores && candidate.isTopPick
                  ? 'border-primary bg-primary-subtle dark:border-primary-dark dark:bg-primary-dark-subtle'
                  : 'border-line dark:border-line-dark'
              }`}
            >
              <div className="flex items-start gap-3">
                <Avatar size={40} className="shrink-0 bg-primary-subtle text-primary dark:bg-primary-dark-subtle dark:text-primary-dark">
                  {initials(candidate.fullName)}
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-ink-primary dark:text-ink-primary-dark">{candidate.fullName}</span>
                    {hasScores && candidate.isTopPick && (
                      <StatusBadge tone="success" icon={<StarFilled />} label="Recommended" />
                    )}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-secondary dark:text-ink-secondary-dark">
                    <span className="inline-flex items-center gap-1">
                      <EnvironmentOutlined /> {candidate.distanceKm} km away
                    </span>
                    <span>{workloadLabel(candidate.currentActiveJobsCount)}</span>
                    {candidate.rating != null && (
                      <span className="inline-flex items-center gap-1">
                        <StarFilled className="text-warning dark:text-warning-dark" /> {candidate.rating}
                      </span>
                    )}
                  </div>
                </div>
                <Button variant="secondary" onClick={() => handleSelect(candidate)}>
                  Select
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
};

AssignVendorModal.propTypes = {
  open: PropTypes.bool.isRequired,
  order: PropTypes.object,
  onClose: PropTypes.func.isRequired,
};

export default AssignVendorModal;
