import api from '../../../../services/apiServices';

export const fetchAllOrders = async (setter) => {
  try {
    const response = await api.get('/orders');
    setter(response.data.orders);
  } catch (error) {}
};

export const fetchOrderById = async (id, setter) => {
  try {
    const response = await api.get(`/orders/${id}`);
    setter(response.data);
  } catch (error) {}
};

export const fetchAllServiceBooking = async (setter) => {
  try {
    const response = await api.get('/bookings');
    setter(response.data);
  } catch (error) {}
};
