import { useStore } from 'zustand';
import { useGlobalStore } from '../../store/store';

const useGetOptions = () => {
  const { categories, productCategory } = useGlobalStore();

  return {
    categoryOtions: categories,
    productCategoryOptions: productCategory,
  };
};

export default useGetOptions;
