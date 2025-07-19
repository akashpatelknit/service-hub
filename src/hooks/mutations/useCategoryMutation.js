import { useMutation, useQueryClient } from '@tanstack/react-query';
import { categoryService } from '../../apis/services/categoryService';

export const useCreateCategory = (value) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: categoryService.createCategory,
    onSuccess: (newUser) => {
      // Invalidate users list
      queryClient.invalidateQueries({ queryKey: ['categories'] });

      // Optimistically update cache
      // queryClient.setQueryData(queryKeys.users.detail(newUser.id), newUser);
    },
    onError: (error) => {
      console.error('Failed to create user:', error);
    },
  });
};

export const useUpdateCategory = (categoryId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (categoryData) => categoryService.updateCategory(categoryId, categoryData),
    onSuccess: (updatedCategory) => {
      // Invalidate users list
      queryClient.invalidateQueries({ queryKey: ['categories'] });

      // Optimistically update cache
      // queryClient.setQueryData(queryKeys.users.detail(updatedCategory.id), updatedCategory);
    },
    onError: (error) => {
      console.error('Failed to update user:', error);
    },
  });
};

export const useDeleteCategory = (id) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => categoryService.deleteCategory(id),
    onSuccess: () => {
      // Invalidate users list
      queryClient.invalidateQueries({ queryKey: ['categories'] });

      // Optionally, remove the deleted category from the cache
      // queryClient.removeQueries({ queryKey: ['category', id] });
    },
    onError: (error) => {
      console.error('Failed to delete user:', error);
    },
  });
};
