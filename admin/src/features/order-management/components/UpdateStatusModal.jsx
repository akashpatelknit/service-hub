import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Modal, Select, message } from 'antd';
import { Button } from '@/components/ds';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { useUpdateOrderStatus } from '../hooks/useOrders';
import { serviceOrderStatusMeta, productOrderStatusMeta } from '../constants/orderStatus';

const metaFor = (orderType) => (orderType === 'service' ? serviceOrderStatusMeta : productOrderStatusMeta);

// Shared by both the list page's row action and the detail page's header button —
// only ever shows `order.allowedNextStatuses`, computed server-side from the same
// transition map the backend enforces on write, so the admin can never pick an
// invalid transition from here.
const UpdateStatusModal = ({ open, order, onClose }) => {
  const { isMobile } = useBreakpoint();
  const [selected, setSelected] = useState(undefined);
  const { mutate, isPending } = useUpdateOrderStatus();

  useEffect(() => {
    if (open) setSelected(undefined);
  }, [open]);

  if (!order) return null;

  const meta = metaFor(order.orderType);
  const options = (order.allowedNextStatuses || []).map((status) => ({ value: status, label: meta(status).label }));
  const isDanger = selected === 'cancelled';

  const handleConfirm = () => {
    if (!selected) return;
    mutate(
      { id: order._id, status: selected },
      {
        onSuccess: () => {
          message.success(`Order ${order.orderNumber} updated to "${meta(selected).label}"`);
          onClose();
        },
        onError: (error) => message.error(error?.message || 'Failed to update order status'),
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
      title={`Update status — ${order.orderNumber}`}
      destroyOnClose
      styles={{ content: { padding: 24 }, header: { marginBottom: 16 }, body: { padding: 0 } }}
    >
      {options.length === 0 ? (
        <p className="mb-6 text-sm text-ink-secondary dark:text-ink-secondary-dark">
          This order is in a final state ({meta(order.status).label}) and has no further valid transitions.
        </p>
      ) : (
        <>
          <p className="mb-3 text-sm text-ink-secondary dark:text-ink-secondary-dark">
            Current status:{' '}
            <span className="font-medium text-ink-primary dark:text-ink-primary-dark">{meta(order.status).label}</span>
          </p>
          <Select className="mb-6 w-full" placeholder="Select new status" value={selected} onChange={setSelected} options={options} />
        </>
      )}
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose} disabled={isPending}>
          Cancel
        </Button>
        {options.length > 0 && (
          <Button variant="primary" danger={isDanger} loading={isPending} disabled={!selected} onClick={handleConfirm}>
            {isDanger ? 'Cancel Order' : 'Update Status'}
          </Button>
        )}
      </div>
    </Modal>
  );
};

UpdateStatusModal.propTypes = {
  open: PropTypes.bool.isRequired,
  order: PropTypes.object,
  onClose: PropTypes.func.isRequired,
};

export default UpdateStatusModal;
