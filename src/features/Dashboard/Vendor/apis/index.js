import api from '../../../../services/apiServices';

const endPoint = '/vendors';

export const fetchVendors = async (gte, lte, setter, setLoader) => {
  setLoader(true);
  const response = await api.get(`${endPoint}?gte=${gte}&lte=${lte}`);
  setter(response.data);
  setLoader(false);
};

export const fetchVendorById = async (id, setter) => {
  const response = await api.get(`${endPoint}/${id}`);
  setter(response.data);
};

export const fetchKycs = async (gte, lte, setter, setLoader) => {
  setLoader(true);
  const response = await api.get(`/vendor-kyc?gte=${gte}&lte=${lte}`);
  setter(response.data);
  setLoader(false);
};

export const fetchKycsById = async (id, setter) => {
  const response = await api.get(`/vendor-kyc/${id}`);
  setter(response.data);
};

export const updateVendor = async (id, values) => {
  await api.patch(`/vendor/edit/${id}`, {
    ...values,
    address: {
      line1: values.line1,
      line2: values?.line2,
      city: values.city,
      state: values.state,
      country: values.country,
      postalCode: values.postalCode,
      addressType: values?.addressType,
    },
  });
};

export const registerVendor = async (values) => {
  await api.post('/vendor/register', {
    ...values,
    address: {
      line1: values.line1,
      line2: values?.line2,
      city: values.city,
      state: values.state,
      country: values.country,
      postalCode: values.postalCode,
      addressType: values?.addressType,
    },
  });
};

export const sendKyc = async (values) => {
  try {
    const {
      vendor,
      firstName,
      lastName,
      dob,
      email,
      phoneNumber,
      documentType,
      documentImage,
      selfieImage,
      ...address
    } = values;

    const payload = {
      vendor,
      firstName,
      lastName,
      dob,
      email,
      phoneNumber,
      documentType,
      documentImage,
      selfieImage,
      address,
    };

    const response = await api.post('/vendor/sendkyc', payload);
    return response.data;
  } catch (error) {
    console.error('Error sending KYC:', error);
    throw error;
  }
};

export const updateKyc = async (id, values) => {
  await api.post(`/vendor-kyc/edit/${id}`, {
    ...values,
    address: {
      line1: values.line1,
      line2: values?.line2,
      city: values.city,
      state: values.state,
      country: values.country,
      postalCode: values.postalCode,
      addressType: values?.addressType,
    },
  });
};

export const updateKycStatus = async (id, status) => {
  await api.post(`/vendor-kyc/edit/${id}`, status);
};

export const fetchVendorServices = async (id, setter) => {
  const response = await api.get(`/services/vendor/${id}`);
  setter(response.data);
};

export const fetchVendorBookings = async (id, setter) => {
  const response = await api.get(`/bookings/vendor/${id}`);
  setter(response.data);
};

export const fetchVendorTransactions = async (id, setter) => {
  const response = await api.get(`/transactions/vendor/${id}`);
  setter(response.data);
};
