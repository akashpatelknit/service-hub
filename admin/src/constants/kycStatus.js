// Mirrors the backend's KYC_STATUS enum exactly (ServiceHub-Backend/src/features/auth/constants/kyc.constants.js) —
// keep both in sync if the backend state machine changes.
export const KYC_STATUSES = [
  'draft',
  'info_submitted',
  'documents_submitted',
  'bank_details_submitted',
  'payment_completed',
  'pending_verification',
  'verified',
  'rejected',
];

export const KYC_STATUS_COLORS = {
  draft: 'default',
  info_submitted: 'default',
  documents_submitted: 'default',
  bank_details_submitted: 'default',
  payment_completed: 'blue',
  pending_verification: 'orange',
  verified: 'green',
  rejected: 'red',
};

export const KYC_STATUS_LABELS = {
  draft: 'Draft',
  info_submitted: 'Info Submitted',
  documents_submitted: 'Documents Submitted',
  bank_details_submitted: 'Bank Details Submitted',
  payment_completed: 'Payment Completed',
  pending_verification: 'Pending Review',
  verified: 'Verified',
  rejected: 'Rejected',
};

// Mirrors the backend's REJECTION_REASONS enum — reject is a fixed-choice dropdown,
// never free text, because the backend validator only accepts these exact values.
export const KYC_REJECTION_REASONS = [
  { value: 'incomplete', label: 'Incomplete submission' },
  { value: 'document_not_verified', label: 'Document could not be verified' },
  { value: 'fraudulent', label: 'Suspected fraudulent submission' },
  { value: 'other', label: 'Other' },
];
