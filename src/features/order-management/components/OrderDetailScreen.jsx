import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Skeleton } from 'antd';
import { UserAddOutlined, SyncOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { PageHeader, StatusBadge, Button, EmptyState } from '@/components/ds';
import { useOrder } from '../hooks/useOrders';
import UpdateStatusModal from './UpdateStatusModal';
import AssignVendorModal from './AssignVendorModal';
import InfoCard from './InfoCard';
import Field from './Field';
import StatusHistoryTimeline from './StatusHistoryTimeline';
import { serviceOrderStatusMeta, productOrderStatusMeta, shippingStatusMeta, paymentStatusMeta } from '../constants/orderStatus';

const currency = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`;

const OrderDetailScreen = () => {
  const { id } = useParams();
  const { data: order, isLoading, isError } = useOrder(id);
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [vendorModalOpen, setVendorModalOpen] = useState(false);

  if (isLoading) {
    return (
      <div>
        <Skeleton active paragraph={{ rows: 2 }} className="mb-6" />
        <Skeleton active paragraph={{ rows: 8 }} />
      </div>
    );
  }

  if (isError || !order) {
    return <EmptyState title="Order not found" description="This order may have been removed, or the link is incorrect." />;
  }

  const isService = order.orderType === 'service';
  const listPath = isService ? '/bookings' : '/orders';
  const listLabel = isService ? 'Bookings' : 'Orders';
  const statusMeta = isService ? serviceOrderStatusMeta(order.status) : productOrderStatusMeta(order.status);

  return (
    <div>
      <PageHeader
        breadcrumb={[
          'Main Menu',
          <Link key="list" to={listPath} className="hover:underline">
            {listLabel}
          </Link>,
          order.orderNumber,
        ]}
        title={
          <div className="flex flex-wrap items-center gap-3">
            <span>{order.orderNumber}</span>
            <StatusBadge tone={statusMeta.tone} label={statusMeta.label} />
          </div>
        }
        subtitle={order.createdAt ? `Placed ${dayjs(order.createdAt).format('MMM D, YYYY · h:mm A')}` : undefined}
        actions={
          <Button variant="primary" icon={<SyncOutlined />} onClick={() => setStatusModalOpen(true)}>
            Update Status
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <InfoCard title="Items">
            <ul className="divide-y divide-line dark:divide-line-dark">
              {order.items?.map((item, i) => (
                <li key={i} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  {isService ? (
                    <div>
                      <div className="text-sm font-medium text-ink-primary dark:text-ink-primary-dark">{item.serviceNameSnapshot}</div>
                      <div className="text-xs text-ink-muted dark:text-ink-muted-dark">{item.durationSnapshot} min</div>
                      {item.addonsSnapshot?.length > 0 && (
                        <ul className="mt-1 space-y-0.5">
                          {item.addonsSnapshot.map((addon, j) => (
                            <li key={j} className="text-xs text-ink-secondary dark:text-ink-secondary-dark">
                              + {addon.name} ({currency(addon.price)})
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <div>
                      <div className="text-sm font-medium text-ink-primary dark:text-ink-primary-dark">{item.productNameSnapshot}</div>
                      <div className="text-xs text-ink-muted dark:text-ink-muted-dark">Qty {item.quantity}</div>
                    </div>
                  )}
                  <div className="shrink-0 text-sm font-medium tabular-nums text-ink-primary dark:text-ink-primary-dark">
                    {currency(isService ? item.priceSnapshot : item.priceSnapshot * item.quantity)}
                  </div>
                </li>
              ))}
            </ul>
          </InfoCard>

          <InfoCard title="Address">
            <p className="mb-2 text-xs text-ink-muted dark:text-ink-muted-dark">
              Captured at checkout — not linked to the customer&apos;s live address book.
            </p>
            <div className="text-sm text-ink-primary dark:text-ink-primary-dark">{order.addressSnapshot?.fullAddress}</div>
            <div className="text-sm text-ink-secondary dark:text-ink-secondary-dark">
              {[order.addressSnapshot?.city, order.addressSnapshot?.state, order.addressSnapshot?.pincode].filter(Boolean).join(', ')}
            </div>
            {order.addressSnapshot?.label && (
              <span className="mt-2 inline-flex items-center rounded-pill bg-surface-sunken px-2 py-0.5 text-xs text-ink-secondary dark:bg-surface-dark-sunken dark:text-ink-secondary-dark">
                {order.addressSnapshot.label}
              </span>
            )}
          </InfoCard>

          <InfoCard title="Status History">
            <StatusHistoryTimeline entries={order.statusHistory} orderType={order.orderType} />
          </InfoCard>
        </div>

        <div className="space-y-4">
          <InfoCard title="Customer">
            <div className="space-y-3">
              <Field label="Name" value={[order.user?.firstName, order.user?.lastName].filter(Boolean).join(' ')} />
              <Field label="Phone" value={order.user?.phoneNumber} />
              <Field label="Email" value={order.user?.email} />
            </div>
            {order.user?._id && (
              <Link
                to={`/users/${order.user._id}`}
                className="mt-4 inline-block text-sm font-medium text-primary hover:underline dark:text-primary-dark"
              >
                View customer profile →
              </Link>
            )}
          </InfoCard>

          {isService ? (
            <>
              <InfoCard title="Scheduled">
                <div className="space-y-3">
                  <Field label="Date" value={order.scheduledDate ? dayjs(order.scheduledDate).format('MMM D, YYYY') : undefined} />
                  <Field label="Slot" value={order.scheduledSlot} />
                </div>
              </InfoCard>

              <InfoCard
                title="Assigned Vendor"
                actions={
                  !order.assignedVendor &&
                  order.allowedNextStatuses?.includes('assigned') && (
                    <Button variant="secondary" icon={<UserAddOutlined />} onClick={() => setVendorModalOpen(true)}>
                      Assign
                    </Button>
                  )
                }
              >
                {order.assignedVendor ? (
                  <div className="space-y-3">
                    <Field
                      label="Name"
                      value={[order.assignedVendor.firstName, order.assignedVendor.lastName].filter(Boolean).join(' ')}
                    />
                    <Field label="Phone" value={order.assignedVendor.phoneNumber} />
                  </div>
                ) : (
                  <p className="text-sm font-medium text-warning dark:text-warning-dark">Unassigned</p>
                )}
              </InfoCard>
            </>
          ) : (
            <InfoCard title="Shipping">
              <div className="space-y-3">
                <Field label="Provider" value={order.shippingProvider} />
                <Field label="Tracking ID" value={order.trackingId} />
                <Field label="AWB Number" value={order.awbNumber} />
                <Field label="Courier" value={order.courierName} />
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide text-ink-muted dark:text-ink-muted-dark">Status</div>
                  <div className="mt-1">
                    <StatusBadge tone={shippingStatusMeta(order.shippingStatus).tone} label={shippingStatusMeta(order.shippingStatus).label} />
                  </div>
                </div>
              </div>
            </InfoCard>
          )}

          <InfoCard title="Payment">
            <div className="space-y-3">
              <div>
                <div className="text-xs font-medium uppercase tracking-wide text-ink-muted dark:text-ink-muted-dark">Status</div>
                <div className="mt-1">
                  <StatusBadge tone={paymentStatusMeta(order.paymentStatus).tone} label={paymentStatusMeta(order.paymentStatus).label} />
                </div>
              </div>
              <Field label="Payment ID" value={order.paymentId ? <span className="font-mono text-xs">{order.paymentId}</span> : undefined} />
              <Field label="Total Amount" value={currency(order.totalAmount)} />
            </div>
          </InfoCard>
        </div>
      </div>

      <UpdateStatusModal open={statusModalOpen} order={order} onClose={() => setStatusModalOpen(false)} />
      {isService && <AssignVendorModal open={vendorModalOpen} order={order} onClose={() => setVendorModalOpen(false)} />}
    </div>
  );
};

export default OrderDetailScreen;
