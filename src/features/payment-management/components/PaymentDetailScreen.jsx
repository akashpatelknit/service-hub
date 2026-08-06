import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Skeleton, Tooltip } from 'antd';
import { RollbackOutlined, ToolOutlined, ShoppingOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { PageHeader, StatusBadge, Button, EmptyState } from '@/components/ds';
import { usePayment } from '../hooks/usePayments';
import RefundModal from './RefundModal';
import InfoCard from '@/features/order-management/components/InfoCard';
import Field from '@/features/order-management/components/Field';
import { paymentStatusMeta, serviceOrderStatusMeta, productOrderStatusMeta } from '@/features/order-management/constants/orderStatus';

const currency = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`;
const orderDetailPath = (order) => (order.orderType === 'service' ? `/bookings/${order._id}` : `/orders/${order._id}`);
const orderStatusMeta = (order) => (order.orderType === 'service' ? serviceOrderStatusMeta(order.status) : productOrderStatusMeta(order.status));

const PaymentDetailScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: payment, isLoading, isError } = usePayment(id);
  const [refundModalOpen, setRefundModalOpen] = useState(false);

  if (isLoading) {
    return (
      <div>
        <Skeleton active paragraph={{ rows: 2 }} className="mb-6" />
        <Skeleton active paragraph={{ rows: 8 }} />
      </div>
    );
  }

  if (isError || !payment) {
    return <EmptyState title="Payment not found" description="This payment may not exist, or the link is incorrect." />;
  }

  const statusMeta = paymentStatusMeta(payment.status);
  const canRefund = payment.status === 'paid';
  const alreadyRefunded = (payment.refunds || []).filter((r) => r.status === 'processed').reduce((sum, r) => sum + r.amount, 0);

  return (
    <div>
      <PageHeader
        breadcrumb={[
          'Main Menu',
          'Finance',
          <Link key="list" to="/payments" className="hover:underline">
            Payments
          </Link>,
          payment.gatewayOrderId || payment._id,
        ]}
        title={
          <div className="flex flex-wrap items-center gap-3">
            <span>{payment.gatewayOrderId || payment._id}</span>
            <StatusBadge tone={statusMeta.tone} label={statusMeta.label} />
          </div>
        }
        subtitle={payment.createdAt ? `Created ${dayjs(payment.createdAt).format('MMM D, YYYY · h:mm A')}` : undefined}
        actions={
          <Tooltip title={canRefund ? undefined : `Only payments with status "Paid" can be refunded`}>
            <span>
              <Button variant="primary" danger icon={<RollbackOutlined />} disabled={!canRefund} onClick={() => setRefundModalOpen(true)}>
                Initiate Refund
              </Button>
            </span>
          </Tooltip>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <InfoCard title="Linked Orders">
            {payment.linkedOrders?.length > 0 ? (
              <div className="space-y-3">
                {payment.linkedOrders.map((order) => {
                  const meta = orderStatusMeta(order);
                  return (
                    <button
                      key={order._id}
                      type="button"
                      onClick={() => navigate(orderDetailPath(order))}
                      className="flex w-full items-center justify-between gap-3 rounded-card border border-line p-3 text-left transition-theme hover:border-primary dark:border-line-dark dark:hover:border-primary-dark"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary dark:bg-primary-dark-subtle dark:text-primary-dark">
                          {order.orderType === 'service' ? <ToolOutlined /> : <ShoppingOutlined />}
                        </div>
                        <div>
                          <div className="font-medium text-ink-primary dark:text-ink-primary-dark">{order.orderNumber}</div>
                          <div className="text-xs text-ink-muted dark:text-ink-muted-dark">
                            {order.orderType === 'service' ? 'Booking' : 'Product Order'} · {order.itemCount} item
                            {order.itemCount === 1 ? '' : 's'} · {currency(order.totalAmount)}
                          </div>
                        </div>
                      </div>
                      <StatusBadge tone={meta.tone} label={meta.label} />
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-ink-secondary dark:text-ink-secondary-dark">No orders are linked to this payment.</p>
            )}
          </InfoCard>

          <InfoCard title="Refund History">
            {payment.refunds?.length > 0 ? (
              <ul className="divide-y divide-line dark:divide-line-dark">
                {[...payment.refunds].reverse().map((refund, i) => (
                  <li key={i} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                    <div>
                      <div className="text-sm font-medium text-ink-primary dark:text-ink-primary-dark">{currency(refund.amount)}</div>
                      <div className="text-xs text-ink-muted dark:text-ink-muted-dark">
                        {refund.createdAt ? dayjs(refund.createdAt).format('MMM D, YYYY · h:mm A') : '—'}
                        {refund.reason ? ` · ${refund.reason}` : ''}
                      </div>
                      {refund.gatewayRefundId && (
                        <div className="mt-0.5 font-mono text-xs text-ink-muted dark:text-ink-muted-dark">{refund.gatewayRefundId}</div>
                      )}
                    </div>
                    <StatusBadge tone={refund.status === 'processed' ? 'success' : 'danger'} label={refund.status} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-ink-secondary dark:text-ink-secondary-dark">No refunds have been issued for this payment.</p>
            )}
          </InfoCard>
        </div>

        <div className="space-y-4">
          <InfoCard title="Customer">
            <div className="space-y-3">
              <Field label="Name" value={[payment.customer?.firstName, payment.customer?.lastName].filter(Boolean).join(' ')} />
              <Field label="Phone" value={payment.customer?.phoneNumber} />
              <Field label="Email" value={payment.customer?.email} />
            </div>
            {payment.customer?._id && (
              <Link
                to={`/users/${payment.customer._id}`}
                className="mt-4 inline-block text-sm font-medium text-primary hover:underline dark:text-primary-dark"
              >
                View customer profile →
              </Link>
            )}
          </InfoCard>

          <InfoCard title="Gateway Details">
            <div className="space-y-3">
              <Field label="Gateway" value={payment.gateway} />
              <Field label="Gateway Order ID" value={payment.gatewayOrderId ? <span className="font-mono text-xs">{payment.gatewayOrderId}</span> : undefined} />
              <Field
                label="Gateway Payment ID"
                value={payment.gatewayPaymentId ? <span className="font-mono text-xs">{payment.gatewayPaymentId}</span> : undefined}
              />
              <Field label="Method" value={payment.method ? <span className="capitalize">{payment.method}</span> : undefined} />
              <Field label="Amount" value={currency(payment.amount)} />
              <Field label="Currency" value={payment.currency} />
              {alreadyRefunded > 0 && <Field label="Refunded so far" value={currency(alreadyRefunded)} />}
            </div>
          </InfoCard>
        </div>
      </div>

      <RefundModal open={refundModalOpen} payment={payment} onClose={() => setRefundModalOpen(false)} />
    </div>
  );
};

export default PaymentDetailScreen;
