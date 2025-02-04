import api from '../../../../services/apiServices'

export const fetchAllTransactions = async (setter) => {
    try {
        const response = await api.get('/transactions')
        setter(response.data)
    } catch (error) {}
}
