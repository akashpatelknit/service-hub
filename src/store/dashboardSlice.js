import { create } from 'zustand'

const dashboardStore = create((set) => ({
    categories: [],
    isAuthenticated: false,
    admin: {},
    loading: false,

    setCategories: (updater) => set((state) => ({ categories: typeof updater === 'function' ? updater(state.categories) : updater })),
    setLoading: (updater) => set((state) => ({ loading: typeof updater === 'function' ? updater(state.loading) : updater }))
}))

export const useDashboardStore = () => ({
    categories: dashboardStore((state) => state.categories),
    setCategories: dashboardStore((state) => state.setCategories),
    isAuthenticated: dashboardStore((state) => state.isAuthenticated),
    admin: dashboardStore((state) => state.admin),
    loading: dashboardStore((state) => state.loading),
    setLoading: dashboardStore((state) => state.setLoading)
})
