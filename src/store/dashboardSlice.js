import axios from 'axios'
import api from '../services/apiServices'

export const dashboardSlice = (set) => ({
    serviceCategories: [],
    isAuthenticated: false,
    admin: {},
    loading: false,
    fetchServiceCategories: async () => {
        const data = await api.get('/admin/serviceCategory')
        set({ serviceCategories: data })
    },
    setLoading: (value) => {
        set({ loading: value })
    },
    fetchAdmin: async () => {}
})
