import { ENDPOINTS } from '@/apis/endpoints';
import { useMutate } from '@/hooks/useMutate';
import { message } from 'antd';

export const success = (data) => {
  return data?.success;
};

export const useProductMutation = (selectedProduct) => {
  const { mutateAsync: createProduct, isPending: createLoading } = useMutate('POST');
  const { mutateAsync: updateProduct, isPending: updateLoading } = useMutate('PUT');
  const { mutateAsync: deleteProduct, isPending: deleteLoading } = useMutate('DELETE');

  /**
   * Create or Update Product
   */
  const handleSubmit = async (data) => {
    const isEditing = !!selectedProduct?._id;

    const url = isEditing ? ENDPOINTS.PRODUCTS.UPDATE_PRODUCT(selectedProduct._id) : ENDPOINTS.PRODUCTS.ADD_PRODUCT;

    console.log('API URL:', url);

    const res = isEditing ? await updateProduct({ endpoint: url, data }) : await createProduct({ endpoint: url, data });

    if (success(res)) {
      message.success(res?.message || 'Product saved successfully!');
      return res;
    }

    message.error(res?.message || 'Something went wrong while saving product.');
    return res;
  };

  /**
   * Delete Product
   */
  const handleDelete = async (productId) => {
    const url = ENDPOINTS.PRODUCTS.DELETE_PRODUCT(productId);

    const res = await deleteProduct({ endpoint: url });

    if (success(res)) {
      message.success(res?.message || 'Product deleted successfully!');
      return res;
    }

    message.error(res?.message || 'Something went wrong while deleting product.');
    return res;
  };

  return {
    handleSubmit,
    handleDelete,
    loading: createLoading || updateLoading || deleteLoading,
  };
};
