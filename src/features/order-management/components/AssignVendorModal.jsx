import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Modal, Select, message } from 'antd';
import { Button } from '@/components/ds';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { useAssignVendor } from '../hooks/useOrders';
import { useVendorOptions } from '../hooks/useVendorOptions';

// Assigning a vendor also moves the order confirmed -> assigned server-side (see
// ServiceOrderService.assignVendor on the backend) — this modal only ever calls the
// one endpoint, it never issues a separate status-update request.
const AssignVendorModal = ({ open, order, onClose }) => {
  const { isMobile } = useBreakpoint();
  const [vendorId, setVendorId] = useState(undefined);
  const { data: vendorOptions, isLoading: vendorsLoading } = useVendorOptions();
  const { mutate, isPending } = useAssignVendor();

  useEffect(() => {
    if (open) setVendorId(undefined);
  }, [open]);

  if (!order) return null;

  const handleConfirm = () => {
    if (!vendorId) return;
    mutate(
      { id: order._id, vendorId },
      {
        onSuccess: () => {
          message.success(`Vendor assigned to ${order.orderNumber}`);
          onClose();
        },
        onError: (error) => message.error(error?.message || 'Failed to assign vendor'),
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
      width={isMobile ? '100%' : 420}
      style={isMobile ? { top: 0, maxWidth: '100%', paddingBottom: 0 } : undefined}
      className={isMobile ? '!m-0 !h-dvh !max-w-full [&_.ant-modal-content]:!h-dvh [&_.ant-modal-content]:!rounded-none' : undefined}
      title={`Assign vendor — ${order.orderNumber}`}
      destroyOnClose
      styles={{ content: { padding: 24 }, header: { marginBottom: 16 }, body: { padding: 0 } }}
    >
      <p className="mb-3 text-sm text-ink-secondary dark:text-ink-secondary-dark">
        Assigning a vendor moves this order to <span className="font-medium text-ink-primary dark:text-ink-primary-dark">Assigned</span>.
      </p>
      <Select
        className="mb-6 w-full"
        placeholder="Search vendor by name"
        showSearch
        allowClear
        optionFilterProp="label"
        loading={vendorsLoading}
        value={vendorId}
        onChange={setVendorId}
        options={vendorOptions}
      />
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose} disabled={isPending}>
          Cancel
        </Button>
        <Button variant="primary" loading={isPending} disabled={!vendorId} onClick={handleConfirm}>
          Assign Vendor
        </Button>
      </div>
    </Modal>
  );
};

AssignVendorModal.propTypes = {
  open: PropTypes.bool.isRequired,
  order: PropTypes.object,
  onClose: PropTypes.func.isRequired,
};

export default AssignVendorModal;
