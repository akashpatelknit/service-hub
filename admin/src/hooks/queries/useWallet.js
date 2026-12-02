import { useQuery } from '@tanstack/react-query';
import { walletService } from '../../apis/services/walletService';

export const useMyWallet = () => {
  return useQuery({
    queryKey: ['my-wallet'],
    queryFn: () => walletService.getMyWallet(),
    enabled: true,
    // staleTime: 1000 * 60 * 5, // 5 minutes
    // cacheTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useWalletById = (walletId) => {
  return useQuery({
    queryKey: ['wallet', walletId],
    queryFn: () => walletService.getWalletById(walletId),
    enabled: !!walletId,
  });
};

export const useAllWallets = (filters = {}) => {
  
  return useQuery({
    queryKey: ['wallets', filters],
    queryFn: () => walletService.getAllWallets(filters),
    enabled: true,
    // staleTime: 1000 * 60 * 5, // 5 minutes
    // cacheTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useWalletStats = (filters = {}) => {
  return useQuery({
    queryKey: ['wallet-stats', filters],
    queryFn: () => walletService.getWalletStats(filters),
    enabled: true,
    // staleTime: 1000 * 60 * 5, // 5 minutes
    // cacheTime: 1000 * 60 * 10, // 10 minutes
  });
};
