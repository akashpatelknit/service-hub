import { message } from 'antd';
import api from '../../../services/apiServices';
import { productStats } from '../../../features/Dashboard/Product/utils/heplers/contants';
import apiClient from '@/apis/client';

export const fetchAllProducts = async (setter, setStatsItems, filterOptions, setLoading) => {
  setLoading(true);

  const response = await api.get('/products', { ...filterOptions });
  setter(response.data.products);
  for (const item of productStats) {
    item.value = response.data[item.id];
  }
  setStatsItems([...productStats]);
  setLoading(false);
};

export const fetchProductById = async (id, setter) => {
  try {
    const response = await api.get(`/products/${id}`);
    setter(response.data);
  } catch (error) {
    console.log('error', error);
  }
};

export const updateProduct = async (values, id) => {
  try {
    const response = await api.put(`/product/update/${id}`, {
      ...values,
      manufacturer: {
        name: values.manufacturerName,
        brand: values.manufacturerBrand,
        generalDescription: values.generalDescription,
        generalShortDescription: values.generalShortDescription,
      },
    });
    if (response.success) {
      message.success(response.message || 'Product updated successfully');
    }
  } catch (error) {
    message.error(error.response.data.message || 'Failed to update product');
  }
};

export const addProduct = async (values) => {
  try {
    const response = await apiClient.post('/product/add', {
      ...values,
      manufacturer: {
        name: values.manufacturerName,
        brand: values.manufacturerBrand,
        generalDescription: values.generalDescription,
        generalShortDescription: values.generalShortDescription,
      },
    });
    if (response.success) {
      message.success(response.message || 'Product added successfully');
    }
  } catch (e) {
    console.log('error', e);
    message.error(e.response.data.message || 'Failed to add product');
  }
};

export const deleteProduct = async (id) => {
  try {
    const response = await api.delete(`/product/delete/${id}`);
    if (response.success) {
      message.success(response.message || 'Product deleted successfully');
    }
  } catch (e) {
    console.log('error', e);
    message.error(e.response.data.message || 'Failed to delete product');
  }
};
