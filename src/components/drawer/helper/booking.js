const statusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'searching', label: 'Searching Vendors' },
  { value: 'vendor_assigned', label: 'Vendor Assigned' },
  // { value: 'accepted', label: 'Accepted by Vendor' },
  // { value: 'confirmed', label: 'Confirmed' },
  // { value: 'on_route', label: 'Vendor On Route' },
  { value: 'arrived', label: 'Vendor Arrived' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  // { value: 'cancelled_by_user', label: 'Cancelled by User' },
  // { value: 'cancelled_by_vendor', label: 'Cancelled by Vendor' },
  { value: 'cancelled_by_system', label: 'Cancelled by Admin' },
  // { value: 'rejected', label: 'Rejected by Vendor' },
  // { value: 'failed', label: 'Failed Service' },
  // { value: 'expired', label: 'Expired (No Vendor Found)' },
];

const paymentStatusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'unpaid', label: 'Unpaid' },
  { value: 'paid', label: 'Paid' },
  // { value: 'refunded', label: 'Refunded' },
  // { value: 'partial_refund', label: 'Partial Refund' },
  { value: 'failed', label: 'Failed' },
];

const cancelledByOptions = [
  { value: 'User', label: 'User' },
  { value: 'Vendor', label: 'Vendor' },
  { value: 'Admin', label: 'Admin' },
  { value: 'System', label: 'System' },
];

const priceRangeOptions = [
  { value: 'low', label: 'Low (< ₹500)' },
  { value: 'medium', label: 'Medium (₹500 - ₹2000)' },
  { value: 'high', label: 'High (₹2000 - ₹5000)' },
  { value: 'premium', label: 'Premium (> ₹5000)' },
];

const vendorResponseOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'accepted', label: 'Accepted' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'timeout', label: 'Timeout' },
];

export { statusOptions, paymentStatusOptions, cancelledByOptions, priceRangeOptions, vendorResponseOptions };
