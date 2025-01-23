import { create } from 'zustand'

const productStore = create((set) => ({
    products: [],
    productInfo: {},
    loading: false,
    setLoading: (updater) => set((state) => ({ loading: typeof updater === 'function' ? updater(state.loading) : updater })),
    setProducts: (updater) => set((state) => ({ products: typeof updater === 'function' ? updater(state.products) : updater })),
    setProductInfo: (updater) => set((state) => ({ productInfo: typeof updater === 'function' ? updater(state.productInfo) : updater }))
}))

export const useProductStore = () => ({
    products: productStore((state) => state.products),
    setProducts: productStore((state) => state.setProducts),
    loading: productStore((state) => state.loading),
    setLoading: productStore((state) => state.setLoading),
    productInfo: productStore((state) => state.productInfo),
    setProductInfo: productStore((state) => state.setProductInfo)
})
