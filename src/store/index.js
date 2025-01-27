import { create } from 'zustand'

const dashboardStore = create((set) => ({
    categories: [],
    isAuthenticated: false,
    admin: {},
    searchCustomer: [],
    searchVendors: [],
    loading: false,
    setCategories: (updater) => set((state) => ({ categories: typeof updater === 'function' ? updater(state.categories) : updater })),
    setLoading: (updater) => set((state) => ({ loading: typeof updater === 'function' ? updater(state.loading) : updater })),
    setAdmin: (updater) => set((state) => ({ admin: typeof updater === 'function' ? updater(state.admin) : updater })),
    setSearchedCustomer: (updater) => set((state) => ({ searchCustomer: typeof updater === 'function' ? updater(state.searchCustomer) : updater })),
    setSearchedVendors: (updater) => set((state) => ({ searchVendors: typeof updater === 'function' ? updater(state.searchVendors) : updater }))
}))

export const useDashboardStore = () => ({
    categories: dashboardStore((state) => state.categories),
    setCategories: dashboardStore((state) => state.setCategories),
    isAuthenticated: dashboardStore((state) => state.isAuthenticated),
    admin: dashboardStore((state) => state.admin),
    loading: dashboardStore((state) => state.loading),
    setLoading: dashboardStore((state) => state.setLoading),
    setAdmin: dashboardStore((state) => state.setAdmin),
    searchVendors: dashboardStore((state) => state.searchVendors),
    setSearchedVendors: dashboardStore((state) => state.setSearchedVendors),
    searchCustomer: dashboardStore((state) => state.searchCustomer),
    setSearchedCustomer: dashboardStore((state) => state.setSearchedCustomer)
})
