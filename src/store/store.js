import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import api from '../services/apiServices'

const globalStore = create(
    persist(
        (set) => ({
            categories: [],
            products: [],

            setCategories: (updater) =>
                set((state) => ({
                    categories: typeof updater === 'function' ? updater(state.categories) : updater
                })),

            setProducts: (updater) =>
                set((state) => ({
                    products: typeof updater === 'function' ? updater(state.products) : updater
                })),

            fetchInitialData: async () => {
                try {
                    // Parallel data fetching
                    const [categoriesResponse] = await Promise.all([api.get('/categories')])

                    set({
                        categories: categoriesResponse.data
                    })
                } catch (error) {
                    console.error('Initial data fetch failed:', error)
                }
            }
        }),
        {
            name: 'global-storage',
            partialize: (state) => ({
                categories: state.categories,
                products: state.products
            })
        }
    )
)

export const useGlobalStore = () => ({
    categories: globalStore((state) => state.categories),
    setCategories: globalStore((state) => state.setCategories),
    fetchInitialData: globalStore((state) => state.fetchInitialData)
})
