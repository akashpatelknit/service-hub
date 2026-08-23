// Label/tone/action metadata for the Vendor.status enum — mirrors the backend's
// VENDOR_STATUS_TRANSITIONS (service-hub-backend/src/features/vendor-management/
// constants/vendorStatus.constants.js). Transitions aren't re-derived here independent
// of the backend map below; the two are kept in sync by hand since there's no shared
// package between the two repos, same as orderStatus.js mirrors the order state
// machine.
const VENDOR_STATUS_META = {
  pending: { label: 'Pending', tone: 'warning' },
  active: { label: 'Active', tone: 'success' },
  blocked: { label: 'Blocked', tone: 'danger' },
  suspended: { label: 'Suspended', tone: 'neutral' },
};

export const vendorStatusMeta = (status) => VENDOR_STATUS_META[status] || { label: status ?? '—', tone: 'neutral' };

export const VENDOR_STATUS_OPTIONS = Object.entries(VENDOR_STATUS_META).map(([value, { label }]) => ({ value, label }));

// Which status-change buttons a vendor's current status makes valid — e.g. never
// offer "Activate" on an already-active vendor. `danger: true` routes the action
// through a confirmation modal (Block/Suspend); non-danger actions (Activate/Unblock)
// fire directly, matching CustomerTable's existing block-vs-activate asymmetry.
const VENDOR_STATUS_ACTIONS = {
  pending: [
    { targetStatus: 'active', label: 'Activate', danger: false },
    { targetStatus: 'blocked', label: 'Block', danger: true },
  ],
  active: [
    { targetStatus: 'blocked', label: 'Block', danger: true },
    { targetStatus: 'suspended', label: 'Suspend', danger: true },
  ],
  blocked: [{ targetStatus: 'active', label: 'Unblock', danger: false }],
  suspended: [
    { targetStatus: 'active', label: 'Activate', danger: false },
    { targetStatus: 'blocked', label: 'Block', danger: true },
  ],
};

export const vendorStatusActions = (status) => VENDOR_STATUS_ACTIONS[status] || [];
