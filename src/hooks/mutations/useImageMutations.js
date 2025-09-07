import { imageService } from '@/apis/services/imageService';
import { productService } from '@/apis/services/productService';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';

export const useImageMutations = () => {
  const queryClient = useQueryClient();

  // Upload multiple product images
  const uploadProductImages = useMutation({
    mutationFn: ({ productId, files }) => imageService.uploadProductImages(productId, files),
    onSuccess: (response, { productId }) => {
      console.log('uploadProductImages', response);
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product', productId] });
      queryClient.invalidateQueries({ queryKey: ['my-products'] });
      queryClient.invalidateQueries({ queryKey: ['vendor-products'] });

      message.success(`Uploaded ${response.data.totalUploaded} images successfully`);
    },
    onError: (error) => {
      console.error('Failed to upload product images:', error);
      message.error(error?.response?.data?.error || 'Failed to upload product images');
    },
  });

  // Set main product image
  // const setMainImage = useMutation({
  //   mutationFn: ({ productId, imageId }) => productService.setMainProductImage(productId, imageId),
  //   onSuccess: (response, { productId }) => {
  //     console.log('setMainProductImage', response);
  //     queryClient.invalidateQueries({ queryKey: ['products'] });
  //     queryClient.invalidateQueries({ queryKey: ['product', productId] });
  //     queryClient.invalidateQueries({ queryKey: ['my-products'] });
  //     queryClient.invalidateQueries({ queryKey: ['vendor-products'] });

  //     message.success('Main image updated successfully');
  //   },
  //   onError: (error) => {
  //     console.error('Failed to set main image:', error);
  //     message.error(error?.response?.data?.error || 'Failed to set main image');
  //   },
  // });

  // // Delete product image
  // const deleteImage = useMutation({
  //   mutationFn: ({ productId, imageId }) => productService.deleteProductImage(productId, imageId),
  //   onSuccess: (response, { productId }) => {
  //     console.log('deleteProductImage', response);
  //     queryClient.invalidateQueries({ queryKey: ['products'] });
  //     queryClient.invalidateQueries({ queryKey: ['product', productId] });
  //     queryClient.invalidateQueries({ queryKey: ['my-products'] });
  //     queryClient.invalidateQueries({ queryKey: ['vendor-products'] });

  //     message.success('Image deleted successfully');
  //   },
  //   onError: (error) => {
  //     console.error('Failed to delete image:', error);
  //     message.error(error?.response?.data?.error || 'Failed to delete image');
  //   },
  // });

  return {
    uploadProductImages,
    // setMainImage,
    // deleteImage,
  };
};

// Alternative: Individual mutation hooks if you prefer separate hooks

export const useUploadProductImages = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, files }) => productService.uploadProductImages(productId, files),
    onSuccess: (response, { productId }) => {
      console.log('uploadProductImages', response);
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product', productId] });
      queryClient.invalidateQueries({ queryKey: ['my-products'] });
      queryClient.invalidateQueries({ queryKey: ['vendor-products'] });

      message.success(`Uploaded ${response.data.totalUploaded} images successfully`);
    },
    onError: (error) => {
      console.error('Failed to upload product images:', error);
      message.error(error?.response?.data?.error || 'Failed to upload product images');
    },
  });
};

export const useSetMainProductImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, imageId }) => productService.setMainProductImage(productId, imageId),
    onSuccess: (response, { productId }) => {
      console.log('setMainProductImage', response);
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product', productId] });
      queryClient.invalidateQueries({ queryKey: ['my-products'] });
      queryClient.invalidateQueries({ queryKey: ['vendor-products'] });

      message.success('Main image updated successfully');
    },
    onError: (error) => {
      console.error('Failed to set main image:', error);
      message.error(error?.response?.data?.error || 'Failed to set main image');
    },
  });
};

export const useDeleteProductImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, imageId }) => productService.deleteProductImage(productId, imageId),
    onSuccess: (response, { productId }) => {
      console.log('deleteProductImage', response);
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product', productId] });
      queryClient.invalidateQueries({ queryKey: ['my-products'] });
      queryClient.invalidateQueries({ queryKey: ['vendor-products'] });

      message.success('Image deleted successfully');
    },
    onError: (error) => {
      console.error('Failed to delete image:', error);
      message.error(error?.response?.data?.error || 'Failed to delete image');
    },
  });
};
