import { useMutation, useQueryClient } from '@tanstack/react-query';
import { serviceTemplateService } from '../../apis/services/serviceTemplateService';

export const useCreateServiceTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ formData }) => serviceTemplateService.createServiceTemplate(formData),
    onSuccess: (newTemplate) => {
      queryClient.invalidateQueries({ queryKey: ['serviceTemplates'] });
    },
    onError: (error) => {
      console.error('Failed to create service template:', error);
    },
  });
};

export const useUpdateServiceTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, serviceData }) => serviceTemplateService.updateServiceTemplate(id, serviceData),
    onSuccess: (newTemplate) => {
      queryClient.invalidateQueries({ queryKey: ['serviceTemplates'] });
    },
    onError: (error) => {
      console.error('Failed to create service template:', error);
    },
  });
};

export const useDeleteServiceTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => serviceTemplateService.deleteServiceTemplate(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['serviceTemplates'] });
    },
    onError: (error) => {
      console.error('Failed to delete service template:', error);
    },
  });
};

export const useUpdateServiceRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => serviceTemplateService.updateServiceRequestStatus(id, data),
    onSuccess: (updatedTemplate) => {
      queryClient.invalidateQueries({ queryKey: ['serviceTemplate', updatedTemplate._id] });
      queryClient.invalidateQueries({ queryKey: ['vendorServices'] });
    },
    onError: (error) => {
      console.error('Failed to update service template:', error);
    },
  });
};

export const useDeleteServiceRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => serviceTemplateService.deleteServiceRequest(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['serviceTemplates'] });
    },
    onError: (error) => {
      console.error('Failed to delete service request:', error);
    },
  });
};
