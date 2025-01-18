import api from './apiServices'

export const fetchServiceCategories = async () => {
    const response = await api.get('/admin/service/category')
    return response.data
}
