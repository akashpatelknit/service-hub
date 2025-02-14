import { create } from 'zustand';

const serviceStore = create((set) => ({
  services: [],
  serviceDetail: {},
  categories: [],
  subCategories: [],
  childrenCategories: [],
  setServices: (updater) =>
    set((state) => ({ services: typeof updater === 'function' ? updater(state.services) : updater })),
  setServiceDetail: (updater) =>
    set((state) => ({ serviceDetail: typeof updater === 'function' ? updater(state.serviceDetail) : updater })),
  setCategories: (updater) =>
    set((state) => ({ categories: typeof updater === 'function' ? updater(state.categories) : updater })),
  setSubCategories: (updater) =>
    set((state) => ({ subCategories: typeof updater === 'function' ? updater(state.subCategories) : updater })),
  setChildrenCategories: (updater) =>
    set((state) => ({
      childrenCategories: typeof updater === 'function' ? updater(state.childrenCategories) : updater,
    })),
}));

export const useServiceStore = () => ({
  services: serviceStore((state) => state.services),
  setServices: serviceStore((state) => state.setServices),
  serviceDetail: serviceStore((state) => state.serviceDetail),
  setServiceDetail: serviceStore((state) => state.setServiceDetail),
  categories: serviceStore((state) => state.categories),
  subCategories: serviceStore((state) => state.subCategories),
  childrenCategories: serviceStore((state) => state.childrenCategories),
  setCategories: serviceStore((state) => state.setCategories),
  setSubCategories: serviceStore((state) => state.setSubCategories),
  setChildrenCategories: serviceStore((state) => state.setChildrenCategories),
});
