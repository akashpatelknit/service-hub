import { message } from 'antd'
import api from '../../../../../services/apiServices'

export const fetchAllCoupons = async (setter) => {
    try {
        const response = await api.get('/coupon/all')
        setter(response.data)
    } catch (error) {}
}

export const fetchCouponProducts = async (setter) => {
    try {
        const response = await api.get('/coupon/products')
        setter(response.data)
    } catch (error) {}
}

export const fetchCouponServices = async (setter) => {
    try {
        const response = await api.get('/coupon/services')
        setter(response.data)
    } catch (error) {}
}

export const createCoupon = async (data) => {
    try {
        const response = await api.post('/coupon/add', data)
        if (response.success) {
            message.success('Coupon created successfully!')
        }
    } catch (error) {
        console.log('error', error)
        message.error(error.response?.data?.message || 'Failed to create coupon')
    }
}

export const deleteCoupon = async (id) => {
    try {
        const response = await api.delete(`/coupon/delete/${id}`)
        if (response.success) {
            message.success('Coupon deleted successfully!')
        }
    } catch (error) {
        message.error(error.response?.data?.message || 'Failed to delete coupon')
    }
}
