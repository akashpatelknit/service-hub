import api from '../../../services/apiServices';

export const fetchServices = async (status, setter, gte, lte) => {
  const response = await api.get(`/services?gte=${gte}&lte=${lte}`);
  setter(response.data);
};

export const updateServiceStatus = async (data) => {
  const response = await api.post('/services/request/update', data);
  return response;
};

export const fetchServiceById = async (id, setter) => {
  const response = await api.get(`/service/${id}`);
  setter(response.data);
};

export const addService = async (values) => {
  const response = await api.post('/services/add', {
    ...values,
    address: {
      line1: values.line1,
      line2: values?.line2,
      city: values.city,
      state: values.state,
      country: values.country,
      postalCode: values.postalCode,
      addressType: values.addressType,
    },
  });
  return response;
};

export const updateService = async (id, values) => {
  console.log('values api', values);
  const response = await api.put(`/service/edit/${id}`, {
    ...values,
    address: {
      line1: values.line1,
      line2: values?.line2,
      city: values.city,
      state: values.state,
      country: values.country,
      postalCode: values.postalCode,
      addressType: values.addressType,
    },
  });
  return response;
};

export const deleteService = async (id, vendor) => {
  const response = await api.delete(`/service/delete?serviceId=${id}&vendorId=${vendor}`);
  return response;
};

export const fetchCategories = async (setter, type) => {
  const response = await api.get(`/categories?type=${type}`);
  setter(
    response.data?.map((category) => ({
      ...category,
      key: category._id,
    }))
  );
};

export const fetchSubCategoryById = async (id, setter) => {
  const response = await api.get(`/subCategories?categoryId=${id}`);
  setter(response.data);
};

export const fetchAllChildrenCategoryById = async (subcategryId, setter) => {
  const respons = await api.get(`/childrenCategory/${subcategryId}`);
  setter(respons.data);
};
