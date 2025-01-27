import api from '../../../../services/apiServices'

const apiEndpoint = '/categories'
export const fetchCategories = async (setter) => {
    const response = await api.get(apiEndpoint)
    setter(
        response.data?.map((category) => ({
            ...category,
            key: category._id,
            subcategories: category.subcategories?.map((sub) => ({ ...sub, parentId: category._id, type: category.type }))
        }))
    )
}

export const addCategory = async (data) => {
    const response = await api.post('/category/add', data)
    return response.data
}

export const editCategory = async (id, data) => {
    const response = await api.put(`/category/edit/${id}`, data)
    return response.data
}

export const addSubCategory = async (data) => {
    const response = await api.post('/subCategory/add', data)
    return response.data
}

export const editSubCategory = async (categoryId, subcategoryId, data) => {
    const response = await api.put(`/subCategory/edit?categoryId=${categoryId}&subcategoryId=${subcategoryId}`, data)
    return response.data
}

export const deleteSubCategory = async (categoryId, subcategoryId) => {
    const response = await api.delete(`/subCategory/delete/?categoryId=${categoryId}&subcategoryId=${subcategoryId}`)
    return response.data
}
