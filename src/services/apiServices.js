import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_APP_ENVIRONMENT === 'development' ? import.meta.env.VITE_APP_LOCALHOST_BASE_URL : import.meta.env.VITE_APP_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: true
})

const refreshApi = axios.create({
    baseURL: import.meta.env.VITE_APP_ENVIRONMENT === 'development' ? import.meta.env.VITE_APP_LOCALHOST_BASE_URL : import.meta.env.VITE_APP_BASE_URL,
    timeout: 5000,
    withCredentials: true
})

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config

        console.log('originalRequest', originalRequest, originalRequest._retry)

        // Prevent retrying if already retried once
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true // Mark the request as retried

            try {
                // Attempt to refresh the token
                const response = await refreshApi.get('/admin-auth/refresh-token')
                const { accessToken } = response.data.data

                // Store the new token
                localStorage.setItem('accessToken', accessToken)

                // Update Axios defaults and original request headers
                api.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`
                originalRequest.headers['Authorization'] = `Bearer ${accessToken}`

                // Retry the original request with the new token
                return api(originalRequest)
            } catch (refreshError) {
                // If refresh fails, redirect to login
                localStorage.removeItem('accessToken')
                // window.location.href = '/login'
                return Promise.reject(refreshError)
            }
        }

        return Promise.reject(error)
    }
)

export default api
