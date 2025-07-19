import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { userService } from '../../api/services/userService';
import { queryKeys } from '../../utils/queryKeys';

// Get all users
export const useUsers = (filters = {}) => {
  return useQuery({
    queryKey: queryKeys.users.list(filters),
    queryFn: () => userService.getUsers(filters),
    enabled: true,
  });
};

// Get user by ID
export const useUser = (id) => {
  return useQuery({
    queryKey: queryKeys.users.detail(id),
    queryFn: () => userService.getUserById(id),
    enabled: !!id,
  });
};

// Infinite query for pagination
export const useInfiniteUsers = (filters = {}) => {
  return useInfiniteQuery({
    queryKey: queryKeys.users.list(filters),
    queryFn: ({ pageParam = 1 }) => userService.getUsers({ ...filters, page: pageParam }),
    getNextPageParam: (lastPage) => lastPage.nextPage || undefined,
    getPreviousPageParam: (firstPage) => firstPage.prevPage || undefined,
  });
};
