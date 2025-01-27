import { create } from 'zustand'

const serviceStore = create((set) => ({
    services: [],
    serviceInfo: {},
    setServices: (updater) => set((state) => ({ services: typeof updater === 'function' ? updater(state.services) : updater })),
    setServiceInfo: (updater) => set((state) => ({ serviceInfo: typeof updater === 'function' ? updater(state.serviceInfo) : updater }))
}))

export const useServiceStore = () => ({
    services: serviceStore((state) => state.services),
    setServices: serviceStore((state) => state.setServices),
    serviceInfo: serviceStore((state) => state.serviceInfo),
    setServiceInfo: serviceStore((state) => state.setServiceInfo)
})
