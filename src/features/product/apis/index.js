import api from '../../../services/apiServices';

export const fetchAllProducts = async (setter, setLoading) => {
  setLoading(true);
  const response = await api.get('/products');
  setter(response.data.products);
  setLoading(false);
};

export const fetchProductById = async (id, setter) => {
  const response = await api.get(`/product/${id}`);
  setter(response.data);
};

export const updateProduct = async (id, values) => {
  await api.put(`/product/update/${id}`, values);
};

export const addProduct = async (values) => {
  await api.post('/product/add', values);
};
