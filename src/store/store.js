import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../services/apiServices';

const globalStore = create(
  persist(
    (set) => ({
      categories: [],
      subCategories: [],
      childrenCategories: [],
      products: [],
      settings: {},
      searchVendors: [],
      productCategory: [],

      setCategories: (updater) =>
        set((state) => ({
          categories: typeof updater === 'function' ? updater(state.categories) : updater,
        })),
      setSubCategories: (updater) =>
        set((state) => ({
          subCategories: typeof updater === 'function' ? updater(state.subCategories) : updater,
        })),
      setChildrenCategories: (updater) =>
        set((state) => ({
          childrenCategories: typeof updater === 'function' ? updater(state.childrenCategories) : updater,
        })),

      setProducts: (updater) =>
        set((state) => ({
          products: typeof updater === 'function' ? updater(state.products) : updater,
        })),

      fetchInitialData: async () => {
        try {
          // const [
          //   categoriesResponse,
          //   subCategoriesResponse,
          //   childCategoriesResponse,
          //   settingResponse,
          //   searchVendorResponse,
          //   productCategoriesResponse,
          // ] = await Promise.all([
          //   api.get('/categories?type=service'),
          //   api.get('/subCategories'),
          //   api.get('/childrenCategory'),
          //   api.get('/admin/settings'),
          //   api.get(`/vendor/search`),
          //   api.get('/categories?type=product'),
          // ]);
          // set({
          //   categories: categoriesResponse.data,
          //   subCategories: subCategoriesResponse.data,
          //   childrenCategories: childCategoriesResponse.data,
          //   settings: settingResponse.data,
          //   searchVendors: searchVendorResponse.data?.map((item) => ({
          //     value: item?._id,
          //     label: item?.name,
          //   })),
          //   productCategory: productCategoriesResponse
          //     ? productCategoriesResponse.data.map((category) => ({
          //         value: category._id,
          //         label: category.name,
          //       }))
          //     : [],
          // });
        } catch (error) {
          console.error('Initial data fetch failed:', error);
        }
      },
      fetchCategories: async () => {
        try {
          const response = await api.get('/categories');
          set({ categories: response.data });
        } catch (error) {
          console.error('Category fetch failed:', error);
        }
      },
      fetchProducts: async () => {
        try {
          const response = await api.get('/products');
          set({ products: response.data });
        } catch (error) {
          console.error('Product fetch failed:', error);
        }
      },
      fetchSettings: async () => {
        try {
          const response = await api.get('/admin/settings');
          set({ settings: response.data });
        } catch (error) {
          console.error('Settings fetch failed:', error);
        }
      },
    }),
    {
      name: 'global-storage',
      partialize: (state) => ({
        categories: state.categories,
        products: state.products,
      }),
    }
  )
);

export const useGlobalStore = () => ({
  categories: globalStore((state) => state.categories),
  setCategories: globalStore((state) => state.setCategories),
  subCategories: globalStore((state) => state.subCategories),
  setSubCategories: globalStore((state) => state.setSubCategories),
  childrenCategories: globalStore((state) => state.childrenCategories),
  setChildrenCategories: globalStore((state) => state.setChildrenCategories),

  products: globalStore((state) => state.products),
  setProducts: globalStore((state) => state.setProducts),

  settings: globalStore((state) => state.settings),
  searchVendors: globalStore((state) => state.searchVendors),

  productCategory: globalStore((state) => state.productCategory),

  fetchCategories: globalStore((state) => state.fetchCategories),
  fetchProducts: globalStore((state) => state.fetchProducts),
  fetchSettings: globalStore((state) => state.fetchSettings),
  fetchInitialData: globalStore((state) => state.fetchInitialData),
});
