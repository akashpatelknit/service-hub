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
  purpose?: string;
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

/**
 * PATCH /auth/vendor/me — allowlisted by CoreAccessor.updateVendorCoreFields on the
 * backend. Deliberately excludes `avatar`: no presigned-upload flow exists for it yet
 * (see kyc.ts's getUploadUrl for the pattern a future avatar upload would follow).
 */
export interface UpdateVendorProfilePayload {
  firstName?: string;
  lastName?: string;
  middleName?: string;
  email?: string;
  phoneNumber?: string;
  dob?: string;
  purpose?: string;
  serviceRadius?: number;
  isAvailable?: boolean;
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

/**
 * ---------- Services, Earnings ----------
 *
 * Mock-shaped — no live backend endpoint this app talks to yet. Real vendor
 * "services" are an admin-priced catalog the vendor can only request to offer
 * (features/service-catalog/vendorService.model.js — see the real, wired-up
 * "Service Offer Requests" section further below) — not vendor-managed pricing.
 * Real earnings aggregates exist server-side (GET /vendor/stats,
 * GET /transactions/vendor/:id) but aren't wired into any src/api/*.ts module here
 * yet. These types/mocks are shaped so a later real integration is a matter of
 * swapping the api/*.ts implementation, not the UI.
 */

export type VendorServiceStatus = 'active' | 'inactive';
export type PricingType = 'fixed' | 'hourly' | 'per-guest' | 'per-unit';

export interface ServiceAddon {
  name: string;
  price: number;
}

export interface VendorService {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  startingPrice: number;
  pricingType: PricingType;
  bookingsCount: number;
  status: VendorServiceStatus;
  availability: string;
  addons: ServiceAddon[];
  terms: string;
}

export type EarningsRangeKey = '7d' | '30d' | '3m' | '6m' | '1y';

export interface RevenuePoint {
  date: string;
  revenue: number;
  bookings: number;
}

export interface EarningsSummary {
  totalRevenue: number;
  thisMonth: number;
  lastMonth: number;
  pendingPayout: number;
  paidOut: number;
  totalBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  conversionRate: number;
  averageOrderValue: number;
  averageRating: number;
  cancellationRate: number;
  repeatCustomers: number;
  monthlyComparison: { month: string; revenue: number }[];
  servicePerformance: { serviceName: string; revenue: number; bookings: number }[];
  revenueSeries: Record<EarningsRangeKey, RevenuePoint[]>;
}

export type ActivityEventType = 'request_received' | 'booking_accepted' | 'payment_received' | 'booking_completed' | 'customer_cancelled';

export interface ActivityEvent {
  id: string;
  type: ActivityEventType;
  title: string;
  description: string;
  timestamp: string;
}

export interface VendorNotification {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
}

export type VerificationDocStatus = 'verified' | 'pending' | 'required';

export interface VerificationDocument {
  label: string;
  status: VerificationDocStatus;
}

/**
 * ---------- Service Offer Requests (real backend: features/service-catalog) ----------
 *
 * The "request approval to offer a catalog Category or Subcategory" flow — distinct
 * from `VendorService` above (which is the mocked vendor-priced listing concept).
 * Deliberately broader than the individual leaf Service: a vendor requests "AC"
 * (category, covers every current/future subcategory and service under it) or
 * "AC Repair" (subcategory, covers every current/future service under just that
 * subcategory) once, rather than each service one at a time. Backed by
 * GET/POST/DELETE /v1/service-catalog/vendor-services/* — see
 * src/api/serviceOfferRequests.ts.
 */

export type ServiceOfferRequestStatus = 'pending' | 'approved' | 'rejected';
export type ServiceOfferTargetType = 'category' | 'subcategory';

export interface CatalogTargetSummary {
  _id: string;
  name: string;
  description?: string;
  targetType: ServiceOfferTargetType;
  // Present only when targetType is 'subcategory' — its parent category, for context.
  category?: { _id: string; name: string };
}

export interface ServiceOfferRequest {
  _id: string;
  status: ServiceOfferRequestStatus;
  targetType: ServiceOfferTargetType;
  requestedAt: string;
  reviewedAt: string | null;
  rejectionReason: string | null;
  target: {
    _id: string;
    name: string;
  };
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ListServiceOfferRequestsParams {
  status?: ServiceOfferRequestStatus;
  page?: number;
  limit?: number;
}
