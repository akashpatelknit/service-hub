import { useQuery } from '@tanstack/react-query';
import { userService } from '../../apis/services/userService';

export const useAllUsers = (filters = {}) => {
  return useQuery({
    queryKey: ['users', filters],
    queryFn: () => userService.getAllUsers(filters),
    enabled: true,
    // staleTime: 1000 * 60 * 5, // 5 minutes
    // cacheTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useUserStats = (filters = {}) => {
  return useQuery({
    queryKey: ['user-stats', filters],
    queryFn: () => userService.getUserStats(filters),
    enabled: true,
    // staleTime: 1000 * 60 * 5, // 5 minutes
    // cacheTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useCurrentUserProfile = () => {
  return useQuery({
    queryKey: ['current-user-profile'],
    queryFn: () => userService.getCurrentUserProfile(),
    enabled: true,
    // staleTime: 1000 * 60 * 5, // 5 minutes
    // cacheTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useUserById = (id) => {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => userService.getUserById(id),
    enabled: !!id,
  });
};

export const useUserPublicProfile = (id) => {
  return useQuery({
    queryKey: ['user-public-profile', id],
    queryFn: () => userService.getUserPublicProfile(id),
    enabled: !!id,
  });
};
