import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../../apis/services/categoryService';

export const useCategories = (filters = {}) => {
  return useQuery({
    queryKey: ['categories', filters],
    queryFn: () => categoryService.getAllCategories(filters),
    enabled: true,
    // staleTime: 1000 * 60 * 5, // 5 minutes
    // cacheTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useCategoryById = (id) => {
  return useQuery({
    queryKey: ['category', id],
    queryFn: () => categoryService.getCategoryById(id),
    enabled: !!id,
    // staleTime: 1000 * 60 * 5, // 5 minutes
    // cacheTime: 1000 * 60 * 10, // 10 minutes
  });
};
