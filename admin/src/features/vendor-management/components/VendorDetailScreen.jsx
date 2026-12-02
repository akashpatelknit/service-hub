import { useState } from 'react';
import PropTypes from 'prop-types';
import { useParams, Link } from 'react-router-dom';
import { Skeleton, Avatar, Tooltip, message } from 'antd';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { CheckCircleFilled, CloseCircleFilled } from '@ant-design/icons';
import { PageHeader, StatusBadge, Button, EmptyState, InfoCard, Field, getTone } from '@/components/ds';
import { serviceOrderStatusMeta } from '@/features/order-management/constants/orderStatus';
import ConfirmActionModal from '../../customer-management/components/ConfirmActionModal';
import { useVendor, useUpdateVendorStatus } from '../hooks/useVendors';
import { vendorStatusMeta, vendorStatusActions } from '../constants/vendorStatus';

dayjs.extend(relativeTime);

const initials = (vendor) => `${vendor?.firstName?.[0] ?? ''}${vendor?.lastName?.[0] ?? ''}`.toUpperCase() || 'V';

const availabilityMeta = (vendor) => {
  if (vendor.isOnline && vendor.isAvailable) return { tone: 'success', label: 'Online & available' };
  if (vendor.isOnline) return { tone: 'warning', label: 'Online, unavailable' };
  return { tone: 'neutral', label: 'Offline' };
};

// text-primary is the "success" tone's text color everywhere else in the app (see
// ds/tones.js's success.chipText) — there's no separate `success` Tailwind color
// family, so this reuses the same token rather than inventing a new class.
const VerificationRow = ({ label, verified }) => (
  <div className="flex items-center justify-between">
    <span className="text-sm text-ink-secondary dark:text-ink-secondary-dark">{label}</span>
    {verified ? (
      <CheckCircleFilled className="text-primary dark:text-primary-dark" />
    ) : (
      <CloseCircleFilled className="text-ink-muted dark:text-ink-muted-dark" />
    )}
  </div>
);

VerificationRow.propTypes = {
  label: PropTypes.string.isRequired,
  verified: PropTypes.bool,
};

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

const VendorDetailScreen = () => {
  const { id } = useParams();
  const { data, isLoading, isError } = useVendor(id);
  const [pendingAction, setPendingAction] = useState(undefined); // { action }
  const updateStatus = useUpdateVendorStatus();

  if (isLoading) {
    return (
      <div>
        <Skeleton active paragraph={{ rows: 2 }} className="mb-6" />
        <Skeleton active paragraph={{ rows: 8 }} />
      </div>
    );
  }

  if (isError || !data?.vendor) {
    return <EmptyState title="Vendor not found" description="This vendor may have been removed, or the link is incorrect." />;
  }

  const { vendor, addresses, approvedServices, recentOrders } = data;
  const statusMeta = vendorStatusMeta(vendor.status);
  const availability = availabilityMeta(vendor);

  const closeConfirm = () => setPendingAction(undefined);

  const applyStatus = async (action) => {
    try {
      await updateStatus.mutateAsync({ id: vendor._id, status: action.targetStatus });
      message.success(`${vendor.fullName} is now ${action.targetStatus}`);
    } catch (error) {
      message.error(error?.message || 'Could not update vendor status');
    }
  };

  const handleStatusAction = (action) => {
    if (action.danger) {
      setPendingAction({ action });
    } else {
      applyStatus(action);
    }
  };

  const handleConfirm = async () => {
    if (!pendingAction) return;
    await applyStatus(pendingAction.action);
    closeConfirm();
  };

  const confirmCopy = pendingAction ? CONFIRM_COPY[pendingAction.action.targetStatus](vendor.fullName) : { title: '', description: '' };

  return (
    <div>
      <PageHeader
        breadcrumb={[
          'Main Menu',
          <Link key="list" to="/vendors" className="hover:underline">
            Vendors
          </Link>,
          vendor.fullName,
        ]}
        title={
          <div className="flex flex-wrap items-center gap-3">
            <span>{vendor.fullName}</span>
            <StatusBadge tone={statusMeta.tone} label={statusMeta.label} />
          </div>
        }
        actions={
          <div className="flex flex-wrap gap-2">
            {vendorStatusActions(vendor.status).map((action) => (
              <Button
                key={action.targetStatus}
                variant={action.danger ? 'secondary' : 'primary'}
                danger={action.danger}
                onClick={() => handleStatusAction(action)}
              >
                {action.label}
              </Button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <InfoCard title="Approved Services">
            {approvedServices?.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {approvedServices.map((entry) => (
                  <span
                    key={entry._id}
                    className="inline-flex items-center rounded-pill bg-surface-sunken px-3 py-1 text-xs font-medium text-ink-secondary dark:bg-surface-dark-sunken dark:text-ink-secondary-dark"
                  >
                    {entry.target?.name}
                    <span className="ml-1 capitalize text-ink-muted dark:text-ink-muted-dark">({entry.targetType})</span>
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-ink-muted dark:text-ink-muted-dark">Not approved for any services yet.</p>
            )}
          </InfoCard>

          <InfoCard title="Recent Assigned Orders">
            {recentOrders?.length > 0 ? (
              <ul className="divide-y divide-line dark:divide-line-dark">
                {recentOrders.map((order) => {
                  const meta = serviceOrderStatusMeta(order.status);
                  return (
                    <li key={order._id} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                      <Link
                        to={`/bookings/${order._id}`}
                        className="text-sm font-medium text-primary hover:underline dark:text-primary-dark"
                      >
                        {order.orderNumber}
                      </Link>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-ink-muted dark:text-ink-muted-dark">
                          {order.createdAt ? dayjs(order.createdAt).format('MMM D, YYYY') : '—'}
                        </span>
                        <StatusBadge tone={meta.tone} label={meta.label} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-sm text-ink-muted dark:text-ink-muted-dark">No orders assigned to this vendor yet.</p>
            )}
          </InfoCard>
        </div>

        <div className="space-y-4">
          <InfoCard title="Profile">
            <div className="mb-4 flex items-center gap-3">
              <Avatar src={vendor.avatar} size={56} className="shrink-0 bg-primary-subtle text-primary dark:bg-primary-dark-subtle dark:text-primary-dark">
                {!vendor.avatar && initials(vendor)}
              </Avatar>
              <div className="min-w-0">
                <div className="truncate font-semibold text-ink-primary dark:text-ink-primary-dark">{vendor.fullName}</div>
                <div className="truncate text-xs text-ink-muted dark:text-ink-muted-dark">{vendor.phoneNumber}</div>
              </div>
            </div>
            <div className="space-y-3">
              <Field label="Email" value={vendor.email} />
              <VerificationRow label="Email verified" verified={vendor.isEmailVerified} />
              <VerificationRow label="Mobile verified" verified={vendor.isMobileVerified} />
            </div>
          </InfoCard>

          <InfoCard title="Location & Availability">
            <div className="space-y-3">
              <Field label="Service Radius" value={vendor.serviceRadius ? `${vendor.serviceRadius} km` : undefined} />
              <div>
                <div className="text-xs font-medium uppercase tracking-wide text-ink-muted dark:text-ink-muted-dark">Availability</div>
                <div className="mt-1 flex items-center gap-2">
                  <Tooltip title={availability.label}>
                    <span className={`inline-block h-2.5 w-2.5 rounded-full ${getTone(availability.tone).dot}`} />
                  </Tooltip>
                  <span className="text-sm text-ink-primary dark:text-ink-primary-dark">{availability.label}</span>
                </div>
              </div>
              <Field label="Last Seen" value={vendor.lastSeen ? dayjs(vendor.lastSeen).fromNow() : undefined} />
            </div>
          </InfoCard>

          <InfoCard title="Addresses">
            {addresses?.length > 0 ? (
              <div className="space-y-3">
                {addresses.map((address) => (
                  <div key={address._id} className="rounded-md bg-surface-sunken p-3 dark:bg-surface-dark-sunken">
                    <div className="text-sm text-ink-primary dark:text-ink-primary-dark">{address.completeAddress}</div>
                    <span className="mt-2 inline-flex items-center rounded-pill bg-surface px-2 py-0.5 text-xs text-ink-secondary dark:bg-surface-dark dark:text-ink-secondary-dark">
                      {address.label}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-ink-muted dark:text-ink-muted-dark">No addresses on file.</p>
            )}
          </InfoCard>
        </div>
      </div>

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

export default VendorDetailScreen;
