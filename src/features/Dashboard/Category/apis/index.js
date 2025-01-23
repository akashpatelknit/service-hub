import api from '../../../../services/apiServices'

const apiEndpoint = '/categories'
export const fetchCategories = async (setter) => {
    const response = await api.get(apiEndpoint)
    setter(response.data)
}
