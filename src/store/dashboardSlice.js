import axios from 'axios'

export const dashboardSlice = (set) => {
    return {
        serviceCategories: [],
        fetchServiceCategories: async () => {
            const response = await axios.get('/admin/serviceCategory')
            const data = await response.data
            set({ serviceCategories: data })
        }
    }
}
