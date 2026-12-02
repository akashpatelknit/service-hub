import { useMutation, useQueryClient } from '@tanstack/react-query';
import { vendorService } from '../../apis/services/vendorService';
import { message } from 'antd';

export const useUpdateVendorInformation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => vendorService.updateVendorInformation(id),
    onSuccess: (updatedVendor) => {
      queryClient.invalidateQueries({ queryKey: ['vendors'] });
      queryClient.invalidateQueries({ queryKey: ['vendor'] });
    },
    onError: (error) => {
      console.error('Failed to update vendor information:', error);
    },
  });
};
