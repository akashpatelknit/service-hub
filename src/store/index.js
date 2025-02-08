import { create } from 'zustand'

const dashboardStore = create((set) => ({
    categories: [],
    subCategories: [],
    childrenCategories: [],
    isAuthenticated: false,
    admin: {},
    searchCustomer: [],
    searchVendors: [],
    loading: false,
    setCategories: (updater) => set((state) => ({ categories: typeof updater === 'function' ? updater(state.categories) : updater })),
    setSubCategories: (updater) =>
        set((state) => ({
            subCategories: typeof updater === 'function' ? updater(state.subCategories) : updater
        })),
    setChildrenCategories: (updater) =>
        set((state) => ({
            childrenCategories: typeof updater === 'function' ? updater(state.childrenCategories) : updater
        })),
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
    setSearchedCustomer: dashboardStore((state) => state.setSearchedCustomer),

    setSubCategories: dashboardStore((state) => state.setSubCategories),
    subCategories: dashboardStore((state) => state.subCategories),

    setChildrenCategories: dashboardStore((state) => state.setChildrenCategories),
    childrenCategories: dashboardStore((state) => state.childrenCategories)
})
