import { orderService } from '@/apis/services/orderService';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';

export const useOrderMutations = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ orderId, orderStatus }) => orderService.updateOrderStatus(orderId, { orderStatus }),
    onSuccess: (updatedOrder) => {
      console.log('updateOrder', updatedOrder);
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['my-orders'] });
      queryClient.invalidateQueries({ queryKey: ['vendor-orders'] });
      queryClient.invalidateQueries({ queryKey: ['order', updatedOrder._id] });

      message.success(`Order status updated to '${updatedOrder.orderStatus}' successfully`);
    },
    onError: (error) => {
      console.error('Failed to update order status:', error);
      message.error(error?.response?.data?.message || 'Failed to update order status');
    },
  });
};
