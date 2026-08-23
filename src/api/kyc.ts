import { apiGet, apiPost } from './client';
import type {
  KycBankDetailsPayload,
  KycDocumentsPayload,
  KycInfoPayload,
  KycPaymentInitiateResponse,
  KycPaymentVerifyPayload,
  KycRecord,
  KycUploadUrlPayload,
  KycUploadUrlResponse,
} from './types';

const BASE = '/vendor/kyc';

export const kycApi = {
  getStatus: () => apiGet<KycRecord>(`${BASE}/`),

  /** Reopens a rejected KYC record back to 'draft' so the wizard can be resubmitted. */
  resubmit: () => apiPost<KycRecord>(`${BASE}/resubmit`),

  getUploadUrl: (payload: KycUploadUrlPayload) => apiPost<KycUploadUrlResponse>(`${BASE}/documents/upload-url`, payload),

  submitInfo: (payload: KycInfoPayload) => apiPost<KycRecord>(`${BASE}/steps/info`, payload),

  submitDocuments: (payload: KycDocumentsPayload) => apiPost<KycRecord>(`${BASE}/steps/documents`, payload),

  submitBankDetails: (payload: KycBankDetailsPayload) => apiPost<KycRecord>(`${BASE}/steps/bank-details`, payload),

  initiatePayment: (currency = 'INR') => apiPost<KycPaymentInitiateResponse>(`${BASE}/payment/initiate`, { currency }),

  verifyPayment: (payload: KycPaymentVerifyPayload) => apiPost<KycRecord>(`${BASE}/payment/verify`, payload),
};

/**
 * The upload-url flow hands back a presigned R2 URL — the client PUTs raw bytes
 * directly to it, bypassing apiClient (no Bearer header, no envelope unwrapping).
 */
export async function uploadToR2(uploadUrl: string, file: File): Promise<void> {
  const res = await fetch(uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': file.type },
    body: file,
  });
  if (!res.ok) {
    throw new Error(`Upload failed with status ${res.status}`);
  }
}
