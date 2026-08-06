import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Modal, Radio, InputNumber, Input, message } from 'antd';
import { Button } from '@/components/ds';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { useRefundPayment } from '../hooks/usePayments';

const currency = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`;

// This calls the real Razorpay refund API server-side (see
// PaymentService.initiateRefund on the backend) — it genuinely moves money. The copy
// here is deliberately explicit about that, and a failed gateway call surfaces its
// real error rather than a generic "something went wrong" — a convincing-looking but
// silently-fake refund is the one failure mode worse than an ugly error message.
const RefundModal = ({ open, payment, onClose }) => {
  const { isMobile } = useBreakpoint();
  const [refundType, setRefundType] = useState('full');
  const [amount, setAmount] = useState(undefined);
  const [reason, setReason] = useState('');
  const { mutate, isPending } = useRefundPayment();

  const alreadyRefunded = (payment?.refunds || []).filter((r) => r.status === 'processed').reduce((sum, r) => sum + r.amount, 0);
  const remaining = (payment?.amount || 0) - alreadyRefunded;

  useEffect(() => {
    if (open) {
      setRefundType('full');
      setAmount(undefined);
      setReason('');
    }
  }, [open]);

  if (!payment) return null;

  const handleConfirm = () => {
    if (refundType === 'partial' && (!amount || amount <= 0 || amount > remaining)) {
      message.error(`Enter an amount between ₹1 and ${currency(remaining)}`);
      return;
    }

    const payload = { reason: reason.trim() || undefined };
    if (refundType === 'partial') payload.amount = amount;

    mutate(
      { id: payment._id, payload },
      {
        onSuccess: () => {
          message.success(`Refund of ${currency(refundType === 'partial' ? amount : remaining)} processed via Razorpay`);
          onClose();
        },
        onError: (error) => message.error(error?.message || 'Refund failed — the gateway call did not succeed. Nothing was refunded.'),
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
      width={isMobile ? '100%' : 440}
      style={isMobile ? { top: 0, maxWidth: '100%', paddingBottom: 0 } : undefined}
      className={isMobile ? '!m-0 !h-dvh !max-w-full [&_.ant-modal-content]:!h-dvh [&_.ant-modal-content]:!rounded-none' : undefined}
      title={`Initiate refund — ${payment.gatewayOrderId || payment._id}`}
      destroyOnClose
      styles={{ content: { padding: 24 }, header: { marginBottom: 16 }, body: { padding: 0 } }}
    >
      <p className="mb-4 text-sm text-ink-secondary dark:text-ink-secondary-dark">
        This calls Razorpay&apos;s real refund API and moves actual money — it cannot be undone from here. Remaining refundable
        balance: <span className="font-medium text-ink-primary dark:text-ink-primary-dark">{currency(remaining)}</span>
      </p>

      <Radio.Group className="mb-4 flex" value={refundType} onChange={(e) => setRefundType(e.target.value)}>
        <Radio.Button value="full" className="flex-1 text-center">
          Full Refund
        </Radio.Button>
        <Radio.Button value="partial" className="flex-1 text-center">
          Partial Refund
        </Radio.Button>
      </Radio.Group>

      {refundType === 'partial' && (
        <div className="mb-4">
          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-ink-muted dark:text-ink-muted-dark">
            Amount (₹)
          </label>
          <InputNumber className="w-full" min={1} max={remaining} value={amount} onChange={setAmount} placeholder={`Up to ${remaining}`} />
        </div>
      )}

      <div className="mb-6">
        <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-ink-muted dark:text-ink-muted-dark">
          Reason (optional)
        </label>
        <Input.TextArea
          rows={3}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g. Customer requested cancellation"
          maxLength={500}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose} disabled={isPending}>
          Cancel
        </Button>
        <Button variant="primary" danger loading={isPending} onClick={handleConfirm}>
          {refundType === 'full' ? `Refund ${currency(remaining)}` : 'Confirm Refund'}
        </Button>
      </div>
    </Modal>
  );
};

RefundModal.propTypes = {
  open: PropTypes.bool.isRequired,
  payment: PropTypes.object,
  onClose: PropTypes.func.isRequired,
};

export default RefundModal;
