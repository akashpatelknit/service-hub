import api from './apiServices'

const apiEndpoint = '/categories'
export const fetchServiceCategories = async (setter) => {
    const response = await api.get(apiEndpoint)
    setter(response.data)
}
