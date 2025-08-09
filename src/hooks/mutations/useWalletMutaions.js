import { useMutation, useQueryClient } from '@tanstack/react-query';
import { walletService } from '../../apis/services/walletService';
import { message } from 'antd';

export const useCreateWallet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: walletService.createWallet,
    onSuccess: (newWallet) => {
      queryClient.invalidateQueries({ queryKey: ['wallets'] });
      queryClient.invalidateQueries({ queryKey: ['my-wallet'] });
      queryClient.invalidateQueries({ queryKey: ['wallet-stats'] });
    },
    onError: (error) => {
      console.error('Failed to create wallet:', error);
    },
  });
};

export const useAddMoney = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ walletId, amount, ...data }) => walletService.addMoney(walletId, { amount, ...data }),
    onSuccess: (updatedWallet, variables) => {
      queryClient.invalidateQueries({ queryKey: ['wallets'] });
      queryClient.invalidateQueries({ queryKey: ['my-wallet'] });
      queryClient.invalidateQueries({ queryKey: ['wallet', variables.walletId] });
      queryClient.invalidateQueries({ queryKey: ['wallet-stats'] });
    },
    onError: (error) => {
      console.error('Failed to add money to wallet:', error);
    },
  });
};

export const useDeductMoney = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ walletId, amount, ...data }) => walletService.deductMoney(walletId, { amount, ...data }),
    onSuccess: (updatedWallet, variables) => {
      queryClient.invalidateQueries({ queryKey: ['wallets'] });
      queryClient.invalidateQueries({ queryKey: ['my-wallet'] });
      queryClient.invalidateQueries({ queryKey: ['wallet', variables.walletId] });
      queryClient.invalidateQueries({ queryKey: ['wallet-stats'] });
    },
    onError: (error) => {
      console.error('Failed to deduct money from wallet:', error);
    },
  });
};
