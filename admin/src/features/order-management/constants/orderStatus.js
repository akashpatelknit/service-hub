// Label/tone display metadata only — mirrors the backend's status enums
// (service-hub-backend/src/features/service-booking + product-order,
// orderStatus.constants.js). The actual VALID TRANSITIONS are never duplicated here —
// every order the admin API returns already carries `allowedNextStatuses`, computed
// server-side from the same state machine the backend enforces on write.
const SERVICE_ORDER_STATUS_META = {
  pending: { label: 'Pending', tone: 'neutral' },
  confirmed: { label: 'Confirmed', tone: 'info' },
  assigned: { label: 'Assigned', tone: 'warning' },
  'in-progress': { label: 'In Progress', tone: 'purple' },
  completed: { label: 'Completed', tone: 'success' },
  cancelled: { label: 'Cancelled', tone: 'danger' },
};

const PRODUCT_ORDER_STATUS_META = {
  pending: { label: 'Pending', tone: 'neutral' },
  confirmed: { label: 'Confirmed', tone: 'info' },
  packed: { label: 'Packed', tone: 'warning' },
  shipped: { label: 'Shipped', tone: 'purple' },
  delivered: { label: 'Delivered', tone: 'success' },
  returned: { label: 'Returned', tone: 'brand' },
  cancelled: { label: 'Cancelled', tone: 'danger' },
};

const SHIPPING_STATUS_META = {
  pending: { label: 'Pending', tone: 'neutral' },
  'shipment-created': { label: 'Shipment Created', tone: 'info' },
  'picked-up': { label: 'Picked Up', tone: 'warning' },
  'in-transit': { label: 'In Transit', tone: 'purple' },
  'out-for-delivery': { label: 'Out for Delivery', tone: 'purple' },
  delivered: { label: 'Delivered', tone: 'success' },
  failed: { label: 'Failed', tone: 'danger' },
  rto: { label: 'RTO', tone: 'danger' },
};

const PAYMENT_STATUS_META = {
  created: { label: 'Created', tone: 'neutral' },
  pending: { label: 'Pending', tone: 'warning' },
  paid: { label: 'Paid', tone: 'success' },
  failed: { label: 'Failed', tone: 'danger' },
  refunded: { label: 'Refunded', tone: 'neutral' },
};

const lookup = (map, status) => map[status] || { label: status ?? '—', tone: 'neutral' };

export const serviceOrderStatusMeta = (status) => lookup(SERVICE_ORDER_STATUS_META, status);
export const productOrderStatusMeta = (status) => lookup(PRODUCT_ORDER_STATUS_META, status);
export const shippingStatusMeta = (status) => lookup(SHIPPING_STATUS_META, status);
export const paymentStatusMeta = (status) => lookup(PAYMENT_STATUS_META, status);

export const SERVICE_ORDER_STATUS_OPTIONS = Object.entries(SERVICE_ORDER_STATUS_META).map(([value, { label }]) => ({
  value,
  label,
}));

export const PRODUCT_ORDER_STATUS_OPTIONS = Object.entries(PRODUCT_ORDER_STATUS_META).map(([value, { label }]) => ({
  value,
  label,
}));

export const PAYMENT_STATUS_OPTIONS = Object.entries(PAYMENT_STATUS_META).map(([value, { label }]) => ({ value, label }));
