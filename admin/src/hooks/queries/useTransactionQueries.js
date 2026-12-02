import { useQuery } from '@tanstack/react-query';
import { transactionService } from '@/apis/services/transactionServices';

export const useTransactions = (filters = {}) => {
  return useQuery({
    queryKey: ['transactions', filters],
    queryFn: () => transactionService.getTransactions(filters),
    enabled: true,
    // staleTime: 1000 * 60 * 5, // 5 minutes
    // cacheTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useVendorTransactions = (vendorId) => {
  return useQuery({
    queryKey: ['vendor-transactions', vendorId],
    queryFn: () => transactionService.getVendorTransactions(vendorId),
    enabled: !!vendorId,
  });
};

export const useUserTransactions = (userId) => {
  return useQuery({
    queryKey: ['user-transactions', userId],
    queryFn: () => transactionService.getUserTransactions(userId),
    enabled: !!userId,
  });
};
