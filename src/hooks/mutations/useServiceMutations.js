import { useMutation, useQueryClient } from '@tanstack/react-query';
import { vendorServiceService } from '../../apis/services/vendorServiceService';
import { toast } from 'react-hot-toast';

// Create vendor service
export const useCreateVendorService = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: vendorServiceService.createVendorService,
    onSuccess: (newService) => {
      queryClient.invalidateQueries({ queryKey: ['vendorServices'] });
      queryClient.invalidateQueries({ queryKey: ['myServices'] });

      // Update vendor statistics
      if (newService.data?.vendor) {
        queryClient.invalidateQueries({
          queryKey: ['vendorStatistics', newService.data.vendor],
        });
      }

      toast.success('Service created successfully!');
    },
    onError: (error) => {
      console.error('Failed to create vendor service:', error);
      toast.error(error.response?.data?.message || 'Failed to create service');
    },
  });
};

// Update vendor service
export const useUpdateVendorService = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ serviceData, id }) => vendorServiceService.updateVendorService({ id, serviceData }),
    onSuccess: (updatedService) => {
      const serviceId = updatedService.data?._id;

      // Update specific service cache
      queryClient.setQueryData(['vendorService', serviceId], updatedService);

      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: ['vendorServices'] });
      queryClient.invalidateQueries({ queryKey: ['myServices'] });

      if (updatedService.data?.vendor) {
        queryClient.invalidateQueries({
          queryKey: ['vendorServices', 'byVendor', updatedService.data.vendor],
        });
      }

      toast.success('Service updated successfully!');
    },
    onError: (error) => {
      console.error('Failed to update vendor service:', error);
      toast.error(error.response?.data?.message || 'Failed to update service');
    },
  });
};

// Delete vendor service
export const useDeleteVendorService = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => vendorServiceService.deleteVendorService(id),
    onSuccess: (_, serviceId) => {
      // Remove from all related caches
      queryClient.invalidateQueries({ queryKey: ['vendorServices'] });
      queryClient.invalidateQueries({ queryKey: ['myServices'] });
      queryClient.removeQueries({ queryKey: ['vendorService', serviceId] });

      // Update statistics
      queryClient.invalidateQueries({ queryKey: ['vendorStatistics'] });

      toast.success('Service deleted successfully!');
    },
    onError: (error) => {
      console.error('Failed to delete vendor service:', error);
      toast.error(error.response?.data?.message || 'Failed to delete service');
    },
  });
};

// Restore vendor service
export const useRestoreVendorService = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: vendorServiceService.restoreVendorService,
    onSuccess: (restoredService) => {
      queryClient.invalidateQueries({ queryKey: ['vendorServices'] });
      queryClient.invalidateQueries({ queryKey: ['myServices'] });

      if (restoredService.data?.vendor) {
        queryClient.invalidateQueries({
          queryKey: ['vendorStatistics', restoredService.data.vendor],
        });
      }

      toast.success('Service restored successfully!');
    },
    onError: (error) => {
      console.error('Failed to restore vendor service:', error);
      toast.error(error.response?.data?.message || 'Failed to restore service');
    },
  });
};

// Update service status (admin)
export const useUpdateServiceStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: vendorServiceService.updateServiceStatus,
    onSuccess: (updatedService) => {
      const serviceId = updatedService.data?._id;

      queryClient.setQueryData(['vendorService', serviceId], updatedService);
      queryClient.invalidateQueries({ queryKey: ['vendorServices'] });
      queryClient.invalidateQueries({ queryKey: ['vendorServices', 'pending'] });
      queryClient.invalidateQueries({ queryKey: ['vendorServices', 'byStatus'] });

      if (updatedService.data?.vendor) {
        queryClient.invalidateQueries({
          queryKey: ['vendorStatistics', updatedService.data.vendor],
        });
      }

      const statusMessage = updatedService.data?.status;
      toast.success(`Service ${statusMessage} successfully!`);
    },
    onError: (error) => {
      console.error('Failed to update service status:', error);
      toast.error(error.response?.data?.message || 'Failed to update service status');
    },
  });
};

// Toggle service availability
export const useToggleServiceAvailability = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: vendorServiceService.toggleServiceAvailability,
    onSuccess: (updatedService) => {
      const serviceId = updatedService.data?._id;

      queryClient.setQueryData(['vendorService', serviceId], updatedService);
      queryClient.invalidateQueries({ queryKey: ['vendorServices'] });
      queryClient.invalidateQueries({ queryKey: ['myServices'] });

      const availability = updatedService.data?.availability?.isAvailable;
      toast.success(`Service ${availability ? 'enabled' : 'disabled'} successfully!`);
    },
    onError: (error) => {
      console.error('Failed to toggle service availability:', error);
      toast.error(error.response?.data?.message || 'Failed to update availability');
    },
  });
};

// Update service pricing
export const useUpdateServicePricing = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: vendorServiceService.updateServicePricing,
    onSuccess: (updatedPricing, variables) => {
      const serviceId = variables.id;

      // Update the service cache with new pricing
      queryClient.setQueryData(['vendorService', serviceId], (oldData) => {
        if (oldData) {
          return {
            ...oldData,
            data: {
              ...oldData.data,
              pricing: updatedPricing.data,
            },
          };
        }
        return oldData;
      });

      queryClient.invalidateQueries({ queryKey: ['vendorServices'] });
      queryClient.invalidateQueries({ queryKey: ['myServices'] });

      toast.success('Service pricing updated successfully!');
    },
    onError: (error) => {
      console.error('Failed to update service pricing:', error);
      toast.error(error.response?.data?.message || 'Failed to update pricing');
    },
  });
};

// Bulk update service status
export const useBulkUpdateServiceStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ serviceIds, status }) => vendorServiceService.bulkUpdateServiceStatus(serviceIds, status),
    onSuccess: (result, variables) => {
      queryClient.invalidateQueries({ queryKey: ['vendorServices'] });
      queryClient.invalidateQueries({ queryKey: ['vendorServices', 'pending'] });
      queryClient.invalidateQueries({ queryKey: ['vendorServices', 'byStatus'] });

      toast.success(`${variables.serviceIds.length} services updated to ${variables.status}!`);
    },
    onError: (error) => {
      console.error('Failed to bulk update services:', error);
      toast.error(error.response?.data?.message || 'Failed to bulk update services');
    },
  });
};

// Optimistic updates for quick actions
export const useOptimisticToggleAvailability = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: vendorServiceService.toggleServiceAvailability,
    onMutate: async ({ id, isAvailable }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries(['vendorService', id]);

      // Snapshot previous value
      const previousService = queryClient.getQueryData(['vendorService', id]);

      // Optimistically update
      queryClient.setQueryData(['vendorService', id], (old) => ({
        ...old,
        data: {
          ...old?.data,
          availability: {
            ...old?.data?.availability,
            isAvailable,
          },
        },
      }));

      return { previousService };
    },
    onError: (err, variables, context) => {
      // Rollback on error
      if (context?.previousService) {
        queryClient.setQueryData(['vendorService', variables.id], context.previousService);
      }
      toast.error('Failed to update availability');
    },
    onSettled: (data, error, variables) => {
      // Always refetch after error or success
      queryClient.invalidateQueries(['vendorService', variables.id]);
    },
  });
};
