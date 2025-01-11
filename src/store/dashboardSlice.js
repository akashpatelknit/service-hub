import axios from 'axios'

export const dashboardSlice = (set) => ({
    serviceCategories: [],
    isAuthenticated: false,
    admin: {},
    loading: false,
    fetchServiceCategories: async () => {
        const response = await axios.get('/admin/serviceCategory')
        const data = await response.data
        set({ serviceCategories: data })
    },
    setLoading: (value) => {
        set({ loading: value })
    },
    fetchAdmin: async () => {
        set({ loading: true })
        try {
            const response = await axios.get('/admin-auth/current-user')
            const data = response.data
            if (data.statusCode === 200) {
                console.log('data', data.data)
                localStorage.setItem('current_user', data?.data?._id)
                set({ isAuthenticated: true, admin: data, loading: false })
            } else {
                localStorage.removeItem('current_user')
                axios.defaults.headers.common['x-access-token'] = null
                set({ isAuthenticated: false, loading: false })
            }
        } catch (error) {
            console.error(error)
            set({ isAuthenticated: false, loading: false })
        }
    }
})
