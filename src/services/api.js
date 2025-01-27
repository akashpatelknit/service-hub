import api from './apiServices'

const apiEndpoint = '/categories'
export const fetchServiceCategories = async (setter) => {
    const response = await api.get(apiEndpoint)
    setter(response.data)
}

export const searchVendor = async (setter) => {
    api.get(`/vendor/search`).then((res) => {
        setter(
            res.data?.map((item) => ({
                value: item?._id,
                label: item?.name
            }))
        )
    })
}

export const fetchServiceById = async (id, setter) => {
    const response = await api.get(`/service/${id}`)
    setter(response.data)
}
