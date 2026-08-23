/**
 * DTOs mirrored from service-hub-backend (plain JS, no shared .d.ts to import — see
 * Mongoose models under src/core/models & src/features/*\/models and Zod validators
 * under src/features/*\/validators). Keep in sync manually; field names/shapes here
 * are traced directly against backend source, not guessed.
 */

// ---------- Shared ----------

export interface ImageRef {
  key: string;
  url: string;
}

export interface ApiSuccessEnvelope<T> {
  statusCode: number;
  data: T;
  message: string;
  success: true;
}

export interface ApiErrorEnvelope {
  success: false;
  status: number;
  message: string;
  errors?: { field: string; message: string }[];
}

// ---------- Auth (src/features/auth, src/core/models/vendor.model.js) ----------

export type Identity = 'user' | 'vendor' | 'admin';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export type VendorStatus = 'pending' | 'active' | 'blocked' | 'suspended';

export interface VendorProfile {
  _id: string;
  firstName?: string;
  lastName?: string;
  middleName?: string;
  phoneNumber: string;
  email?: string;
  dob?: string;
  avatar?: ImageRef | null;
  isVerified: boolean;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  isBlocked: boolean;
  blockReason?: string;
  status: VendorStatus;
  serviceRadius: number;
  isAvailable: boolean;
  isOnline: boolean;
  lastSeen: string;
  createdAt: string;
  updatedAt: string;
}

/** identifier is matched against email if it looks like one, else phoneNumber (EmailPasswordStrategy). */
export interface LoginPayload {
  identifier: string;
  password: string;
}

/** Vendor.phoneNumber is required at the model layer; email is optional. */
export interface SignupPayload {
  firstName: string;
  lastName: string;
  email?: string;
  phoneNumber: string;
  password: string;
}

export interface ResetPasswordPayload {
  token: string;
  newPassword: string;
}

// ---------- KYC (src/features/auth/models/kyc.model.js) ----------

export type KycStatus =
  | 'draft'
  | 'info_submitted'
  | 'documents_submitted'
  | 'bank_details_submitted'
  | 'payment_completed'
  | 'pending_verification'
  | 'verified'
  | 'rejected';

export type KycDocumentType = 'passport' | 'driving_license' | 'national_id' | 'voter_id' | 'aadhaar';

export type KycRejectionReason = 'other' | 'document_not_verified' | 'incomplete' | 'fraudulent';

export type KycDocumentSlot = 'primary-front' | 'primary-back' | 'secondary-front' | 'secondary-back' | 'selfie';

export interface KycInfo {
  firstName: string;
  lastName: string;
  middleName?: string;
  /** YYYY-MM-DD — matches the backend's kycInfoSchema regex and <input type="date">'s native value format. */
  dob: string;
  email: string;
  phoneNumber: string;
  occupation?: string;
}

export interface KycDocumentEntry {
  type: KycDocumentType;
  number: string;
  frontImage: string;
  backImage?: string;
}

export interface KycDocuments {
  primaryDocument: KycDocumentEntry;
  secondaryDocument?: KycDocumentEntry;
  selfieImage: string;
}

export interface KycBankDetails {
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  bankName?: string;
  branchName?: string;
}

export interface KycRecord {
  _id: string;
  vendor: string;
  status: KycStatus;
  info?: KycInfo;
  documents?: KycDocuments;
  bankDetails?: KycBankDetails;
  rejectionReason?: KycRejectionReason;
  reviewComments?: string;
  createdAt: string;
  updatedAt: string;
}

export type KycInfoPayload = KycInfo;
export type KycDocumentsPayload = KycDocuments;
export type KycBankDetailsPayload = KycBankDetails;

export interface KycUploadUrlPayload {
  slot: KycDocumentSlot;
  fileType: 'image/jpeg' | 'image/png' | 'image/webp';
  fileSize: number;
}

export interface KycUploadUrlResponse {
  uploadUrl: string;
  key: string;
  url: string;
  expiresIn: number;
}

export interface KycRazorpayOrder {
  id: string;
  /** Paise, straight from Razorpay's order-creation response — feed directly into checkout.js, not for display. */
  amount: number;
  currency: string;
}

export interface KycPaymentInitiateResponse {
  transactionId: string;
  /** Rupees, for display (e.g. "Pay ₹500") — see razorpayOrder.amount for the paise value checkout.js needs. */
  amount: number;
  razorpayOrder: KycRazorpayOrder;
  razorpayKeyId: string;
}

export interface KycPaymentVerifyPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

// ---------- Jobs (src/features/service-booking/models/serviceOrder.model.js) ----------

export type ServiceOrderStatus = 'pending' | 'confirmed' | 'assigned' | 'in-progress' | 'completed' | 'cancelled';

/** Forward-only, mirrors backend SERVICE_ORDER_TRANSITIONS — used to compute which action buttons a vendor may see. */
export const VENDOR_SERVICE_ORDER_TRANSITIONS: Partial<Record<ServiceOrderStatus, ServiceOrderStatus[]>> = {
  assigned: ['in-progress'],
  'in-progress': ['completed'],
};

export interface OrderItem {
  serviceId: string;
  serviceNameSnapshot: string;
  priceSnapshot: number;
  durationSnapshot: number;
  addonsSnapshot: { name: string; price: number }[];
}

export interface AddressSnapshot {
  fullAddress: string;
  city: string;
  state: string;
  pincode: string;
  label?: string;
}

export interface OrderStatusHistoryEntry {
  status: ServiceOrderStatus;
  changedAt: string;
  changedByModel: 'User' | 'Vendor' | 'Admin' | 'System';
}

export interface VendorJob {
  _id: string;
  orderNumber: string;
  items: OrderItem[];
  scheduledDate: string;
  scheduledSlot: string;
  status: ServiceOrderStatus;
  statusHistory: OrderStatusHistoryEntry[];
  addressSnapshot: AddressSnapshot;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ListVendorOrdersParams {
  status?: ServiceOrderStatus;
  page?: number;
  limit?: number;
}

// ---------- Wallet (src/models/wallet.model.js — model exists, no live vendor endpoint yet) ----------

export interface WalletTransaction {
  _id: string;
  amount: number;
  type: string;
  status: string;
  createdAt: string;
}

export interface WalletSummary {
  balance: number;
  pendingBalance: number;
  currency: 'INR' | 'USD' | 'EUR';
  transactions: WalletTransaction[];
}
