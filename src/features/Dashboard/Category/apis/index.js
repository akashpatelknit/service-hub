import api from '../../../../services/apiServices'

const apiEndpoint = '/categories'

export const fetchCategoryById = async (id, setter) => {
    const response = await api.get(`/category/${id}`)
    setter(response.data)
}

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

// subcategory

export const fetchSubCategoryById = async (id, setter) => {
    const response = await api.get(`/subCategory/${id}`)
    setter(response.data)
}

export const fetchSubCategories = async (categoryId, setter) => {
    const response = await api.get(`/subCategories/${categoryId}`)
    setter(response.data)
}

export const addSubCategory = async (data) => {
    const response = await api.post('/subCategory/add', data)
    return response.data
}

export const editSubCategory = async (subcategoryId, data) => {
    const response = await api.put(`/subCategory/edit/${subcategoryId}`, data)
    return response.data
}

export const deleteSubCategory = async (categoryId, subcategoryId) => {
    const response = await api.delete(`/subCategory/delete/?categoryId=${categoryId}&subcategoryId=${subcategoryId}`)
    return response.data
}

// children category

export const addChildrenCategory = async (data) => {
    const response = await api.post('/childrenCategory/add', data)
    return response.data
}

export const editChildrenCategory = async (subcategoryId, data) => {
    const response = await api.put(`/subCategory/edit/${subcategoryId}`, data)
    return response.data
}

export const fetchAllChildrenCategory = async (setter) => {
    const respons = await api.get('/childrenCategory')
    setter(respons.data)
}
export const fetchAllChildrenCategoryById = async (subcategryId, setter) => {
    const respons = await api.get(`/childrenCategory/${subcategryId}`)
    setter(respons.data)
}
