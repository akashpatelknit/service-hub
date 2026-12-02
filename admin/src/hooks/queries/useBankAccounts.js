import { useQuery } from '@tanstack/react-query';
import { bankAccountService } from '../../apis/services/bankAccountService';

export const useAllBankAccounts = (filters = {}) => {
  return useQuery({
    queryKey: ['bank-accounts', filters],
    queryFn: () => bankAccountService.getAllBankAccounts(filters),
    enabled: true,
    // staleTime: 1000 * 60 * 5, // 5 minutes
    // cacheTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useBankAccountStats = (filters = {}) => {
  return useQuery({
    queryKey: ['bank-account-stats', filters],
    queryFn: () => bankAccountService.getBankAccountStats(filters),
    enabled: true,
    // staleTime: 1000 * 60 * 5, // 5 minutes
    // cacheTime: 1000 * 60 * 10, // 10 minutes
  });
};
