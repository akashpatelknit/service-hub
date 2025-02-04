import { create } from 'zustand'

const couponStore = create((set) => ({
    coupons: [],
    setCoupons: (updater) => set({ coupons: typeof updater === 'function' ? updater(coupons) : updater }),

    couponProducts: [],
    setCouponProducts: (updater) => set({ couponProducts: typeof updater === 'function' ? updater(couponProducts) : updater }),

    couponServices: [],
    setCouponServices: (updater) => set({ couponServices: typeof updater === 'function' ? updater(couponServices) : updater })
}))

export const useCouponStore = () => ({
    coupons: couponStore((state) => state.coupons),
    setCoupons: couponStore((state) => state.setCoupons),
    couponProducts: couponStore((state) => state.couponProducts),
    setCouponProducts: couponStore((state) => state.setCouponProducts),
    couponServices: couponStore((state) => state.couponServices),
    setCouponServices: couponStore((state) => state.setCouponServices)
})
