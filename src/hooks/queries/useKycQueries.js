import { useQuery } from '@tanstack/react-query';
import { kycService } from '../../apis/services/kycService';

export const useAllKYCs = (filters = {}) => {
  return useQuery({
    queryKey: ['kycs', filters],
    queryFn: () => kycService.getAllKYCs(filters),
    enabled: true,
  });
};

export const usePendingKYCs = () => {
  return useQuery({
    queryKey: ['kycs', 'pending'],
    queryFn: kycService.getPendingKYCs,
  });
};

export const useKYCStats = () => {
  return useQuery({
    queryKey: ['kycs', 'stats'],
    queryFn: kycService.getKYCStats,
  });
};

export const useKYCStatus = () => {
  return useQuery({
    queryKey: ['kyc', 'status'],
    queryFn: kycService.getKYCStatus,
  });
};

export const useKYCById = (id) => {
  return useQuery({
    queryKey: ['kyc', id],
    queryFn: () => kycService.getKYCById(id),
    enabled: !!id,
  });
};
