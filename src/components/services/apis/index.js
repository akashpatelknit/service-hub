import api from '../../../services/apiServices';

export const deleteService = async (vendorId, serviceId) => {
  console.log(vendorId, serviceId);
  try {
    const response = await api.delete(`/service/delete/${vendorId}/${serviceId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
