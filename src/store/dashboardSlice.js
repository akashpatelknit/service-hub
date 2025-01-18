import { fetchServiceCategories } from '../services/api'

export const dashboardSlice = (set) => ({
    serviceCategories: [],
    isAuthenticated: false,
    admin: {},
    loading: false,
    setLoading: (value) => {
        set({ loading: value })
    },
    fetchAdmin: async () => {
        const data = await fetchServiceCategories()
        set({ serviceCategories: data })
    }
})
