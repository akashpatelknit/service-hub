import { useQuery } from '@tanstack/react-query';
import { kycService } from '../../apis/services/kycService';

export const useAllKycs = (params = {}) => {
  return useQuery({
    queryKey: ['kyc-list', params],
    queryFn: () => kycService.getAllKycs(params),
  });
};

export const useKycByVendor = (vendorId) => {
  return useQuery({
    queryKey: ['kyc', vendorId],
    queryFn: () => kycService.getKycByVendor(vendorId),
    enabled: !!vendorId,
  });
};
