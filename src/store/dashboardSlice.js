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
            const response = await axios.get('/admin-auth/current-user', {
                withCredentials: true
            })
            const data = response.data
            console.log('Data', data)

            if (data.statusCode === 200) {
                localStorage.setItem('current_user', data?.data?._id)
                set({ isAuthenticated: true, admin: data, loading: false })
            } else {
                localStorage.removeItem('current_user')
                delete axios.defaults.headers.common['x-access-token']
                set({ isAuthenticated: false, loading: false })
            }
        } catch (error) {
            if (error.response && error.response.status === 401) {
                try {
                    const res = await axios.get('/admin-auth/refresh-token', {
                        withCredentials: true
                    })
                    if (res.data.statusCode === 200) {
                        set({ isAuthenticated: true, loading: false })
                    } else {
                        localStorage.removeItem('current_user')
                        delete axios.defaults.headers.common['x-access-token']
                        set({ isAuthenticated: false, loading: false })
                    }
                } catch (refreshError) {
                    console.error('Refresh token error', refreshError)
                    localStorage.removeItem('current_user')
                    delete axios.defaults.headers.common['x-access-token']
                    set({ isAuthenticated: false, loading: false })
                }
            } else {
                console.error('Error fetching admin', error)
                set({ isAuthenticated: false, loading: false })
            }
        } finally {
            set({ loading: false })
        }
    }
})
