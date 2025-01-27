import { create } from 'zustand'

const vendorStore = create((set) => ({
    vendors: [],
    kycs: [],
    vendorProfile: {},
    kycProfile: {},
    loading: false,
    selectedVendorForAddKyc: {},
    setLoading: (updater) => set((state) => ({ loading: typeof updater === 'function' ? updater(state.loading) : updater })),
    setVendors: (updater) => set((state) => ({ vendors: typeof updater === 'function' ? updater(state.vendors) : updater })),
    setVendorProfile: (updater) => set((state) => ({ vendorProfile: typeof updater === 'function' ? updater(state.vendorProfile) : updater })),
    setKycs: (updater) => set((state) => ({ kycs: typeof updater === 'function' ? updater(state.kycs) : updater })),
    setKycProfile: (updater) => set((state) => ({ kycProfile: typeof updater === 'function' ? updater(state.kycProfile) : updater })),
    setSelectedVendorForAddKyc: (updater) =>
        set((state) => ({ selectedVendorForAddKyc: typeof updater === 'function' ? updater(state.selectedVendorForAddKyc) : updater }))
}))

export const useVendorStore = () => ({
    vendors: vendorStore((state) => state.vendors),
    loading: vendorStore((state) => state.loading),
    setLoading: vendorStore((state) => state.setLoading),
    setVendors: vendorStore((state) => state.setVendors),
    vendorProfile: vendorStore((state) => state.vendorProfile),
    setVendorProfile: vendorStore((state) => state.setVendorProfile),
    kycProfile: vendorStore((state) => state.kycProfile),
    setKycProfile: vendorStore((state) => state.setKycProfile),
    kycs: vendorStore((state) => state.kycs),
    setKycs: vendorStore((state) => state.setKycs),
    selectedVendorForAddKyc: vendorStore((state) => state.selectedVendorForAddKyc),
    setSelectedVendorForAddKyc: vendorStore((state) => state.setSelectedVendorForAddKyc)
})
