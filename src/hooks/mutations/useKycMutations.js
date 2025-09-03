import { useMutation, useQueryClient } from '@tanstack/react-query';
import { kycService } from '../../apis/services/kycService';

export const useSubmitKYC = () => useMutation({ mutationFn: kycService.submitKYC });

export const useApproveKYC = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ kycId, ...kycData }) => kycService.approveKYC(kycId, kycData),
    onSuccess: (approvedKyc, variables) => {
      queryClient.invalidateQueries({ queryKey: ['kycs'] }); // Invalidate list
      queryClient.invalidateQueries({ queryKey: ['kycs', {}] }); // If you use empty filters
      queryClient.invalidateQueries({ queryKey: ['kycs', variables.filters] }); // If filters are dynamic
      queryClient.invalidateQueries({ queryKey: ['vendor-kyc'] });
      queryClient.invalidateQueries({ queryKey: ['kyc', variables.kycId] });
      queryClient.invalidateQueries({ queryKey: ['kyc'] });
      queryClient.invalidateQueries({ queryKey: ['vendors'] });
    },

    onError: (error) => {
      console.error('Failed to approve KYC:', error);
    },
  });
};

export const useVerifyDocument = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ kycId, ...documentData }) => vendorKycService.verifyDocument(kycId, documentData),
    onSuccess: (verifiedDoc, variables) => {
      queryClient.invalidateQueries({ queryKey: ['vendor-kyc'] });
      queryClient.invalidateQueries({ queryKey: ['vendor-kyc', variables.kycId] });
      queryClient.invalidateQueries({ queryKey: ['vendors'] });
    },
    onError: (error) => {
      console.error('Failed to verify document:', error);
    },
  });
};

export const useRejectKYC = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => kycService.rejectKYC(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['kycs'] });
      queryClient.invalidateQueries({ queryKey: ['kyc', id] });
    },
  });
};

export const useMarkForReview = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: kycService.markForReview,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['kycs'] });
    },
  });
};

export const useUpdatePaymentStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) => kycService.updatePaymentStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['kycs'] });
    },
  });
};

export const useDeleteKYC = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: kycService.deleteKYC,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['kycs'] });
    },
  });
};

export const useBulkUpdateKYCStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: kycService.bulkUpdateKYCStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['kycs'] });
    },
  });
};
