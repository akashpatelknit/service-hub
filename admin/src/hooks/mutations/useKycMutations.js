import { useMutation, useQueryClient } from '@tanstack/react-query';
import { kycService } from '../../apis/services/kycService';

export const useApproveKyc = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ vendorId, comments }) => kycService.approveKyc(vendorId, { comments }),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['kyc-list'] });
      queryClient.invalidateQueries({ queryKey: ['kyc', variables.vendorId] });
    },
    onError: (error) => {
      console.error('Failed to approve KYC:', error);
    },
  });
};

export const useRejectKyc = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ vendorId, reason, comments }) => kycService.rejectKyc(vendorId, { reason, comments }),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['kyc-list'] });
      queryClient.invalidateQueries({ queryKey: ['kyc', variables.vendorId] });
    },
    onError: (error) => {
      console.error('Failed to reject KYC:', error);
    },
  });
};
