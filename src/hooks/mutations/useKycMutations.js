import { useMutation, useQueryClient } from '@tanstack/react-query';
import { kycService } from '../../apis/services/kycService';

export const useSubmitKYC = () => useMutation({ mutationFn: kycService.submitKYC });

export const useApproveKYC = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => kycService.approveKYC(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['kycs'] });
      queryClient.invalidateQueries({ queryKey: ['kyc', id] });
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
