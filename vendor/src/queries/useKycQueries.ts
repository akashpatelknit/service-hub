import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { kycApi, uploadToR2 } from '@/api/kyc';
import type {
  KycBankDetailsPayload,
  KycDocumentSlot,
  KycDocumentsPayload,
  KycInfoPayload,
  KycPaymentInitiateResponse,
  KycPaymentVerifyPayload,
  KycRecord,
  KycUploadUrlPayload,
} from '@/api/types';
import type { NormalizedApiError } from '@/api/client';
import { queryKeys } from '@/lib/queryKeys';

// A vendor who has never started KYC gets a 404 from the backend — represented here
// as `null` ("not started yet"), not an error state. Ported from the Expo app's
// useKycStatus, which this exact polling behavior was already validated against.
export function useKycStatus() {
  return useQuery<KycRecord | null, NormalizedApiError>({
    queryKey: queryKeys.kyc.status(),
    queryFn: async () => {
      try {
        return await kycApi.getStatus();
      } catch (error) {
        if ((error as NormalizedApiError).status === 404) return null;
        throw error;
      }
    },
    refetchOnWindowFocus: true,
    refetchOnMount: 'always',
    // Only poll while a verdict is actually pending — nothing to wait for otherwise.
    refetchInterval: (query) => (query.state.data?.status === 'pending_verification' ? 45000 : false),
  });
}

function useKycStepMutation<TPayload>(mutationFn: (payload: TPayload) => Promise<KycRecord>) {
  const queryClient = useQueryClient();
  return useMutation<KycRecord, NormalizedApiError, TPayload>({
    mutationFn,
    onSuccess: (record) => queryClient.setQueryData(queryKeys.kyc.status(), record),
  });
}

export function useSubmitKycInfo() {
  return useKycStepMutation<KycInfoPayload>(kycApi.submitInfo);
}

export function useSubmitKycDocuments() {
  return useKycStepMutation<KycDocumentsPayload>(kycApi.submitDocuments);
}

export function useSubmitKycBankDetails() {
  return useKycStepMutation<KycBankDetailsPayload>(kycApi.submitBankDetails);
}

export function useResubmitKyc() {
  return useKycStepMutation<void>(() => kycApi.resubmit());
}

export function useInitiateKycPayment() {
  return useMutation<KycPaymentInitiateResponse, NormalizedApiError, void>({
    mutationFn: () => kycApi.initiatePayment(),
  });
}

export function useVerifyKycPayment() {
  return useKycStepMutation<KycPaymentVerifyPayload>(kycApi.verifyPayment);
}

interface UploadKycDocumentInput {
  slot: KycDocumentSlot;
  file: File;
}

// Two-step: ask the backend for a presigned R2 PUT URL, then upload the file bytes
// straight there. Returns the public URL to plug into the documents step payload.
export function useUploadKycDocument() {
  return useMutation<string, NormalizedApiError, UploadKycDocumentInput>({
    mutationFn: async ({ slot, file }) => {
      const { uploadUrl, url } = await kycApi.getUploadUrl({
        slot,
        fileType: file.type as KycUploadUrlPayload['fileType'],
        fileSize: file.size,
      });
      await uploadToR2(uploadUrl, file);
      return url;
    },
  });
}
