import api from '../../../services/apiServices'

export const fetchServices = async (setter) => {
    // setLoading(true)
    const response = await api.get('/services')
    setter(response.data)
    // setLoading(false)
}

export const fetchServiceById = async (id, setter) => {
    const response = await api.get(`/service/${id}`)
    setter(response.data)
}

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
            addressType: values.addressType
        }
    })
    return response
}

export const updateService = async (id, values) => {
    console.log('values api', values)
    const response = await api.put(`/service/edit/${id}`, {
        ...values,
        address: {
            line1: values.line1,
            line2: values?.line2,
            city: values.city,
            state: values.state,
            country: values.country,
            postalCode: values.postalCode,
            addressType: values.addressType
        }
    })
    return response
}

export const deleteService = async (id, vendor) => {
    const response = await api.delete(`/service/delete?serviceId=${id}&vendor=${vendor}`)
    return response
}
