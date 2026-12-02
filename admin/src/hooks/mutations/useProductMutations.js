import { useMutation, useQueryClient } from '@tanstack/react-query';
import { productService } from '../../apis/services/productService';
import { message } from 'antd';

export const useAddProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: productService.addProduct,
    onSuccess: (newProduct) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
    onError: (error) => {
      console.error('Failed to add product:', error);
    },
  });
};

export const useEditProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productData, productId }) => productService.editProduct(productId, productData),
    onSuccess: (updatedProduct, variables) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product', variables.productId] });
    },
    onError: (error) => {
      console.error('Failed to edit product:', error);
    },
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => productService.deleteProduct(id),
    onSuccess: (deletedProduct, productId) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.removeQueries({ queryKey: ['product', productId] });
    },
    onError: (error) => {
      console.error('Failed to delete product:', error);
    },
  });
};
