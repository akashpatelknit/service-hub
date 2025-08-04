import { useMutation, useQueryClient } from '@tanstack/react-query';
import { serviceTemplateService } from '../../apis/services/serviceTemplateService';

export const useCreateServiceTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: serviceTemplateService.createServiceTemplate,
    onSuccess: (newTemplate) => {
      queryClient.invalidateQueries({ queryKey: ['serviceTemplates'] });
    },
    onError: (error) => {
      console.error('Failed to create service template:', error);
    },
  });
};

export const useUpdateServiceRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }) => serviceTemplateService.updateServiceRequestStatus(id, status),
    onSuccess: (updatedTemplate) => {
      queryClient.invalidateQueries({ queryKey: ['serviceTemplate', updatedTemplate._id] });
    },
    onError: (error) => {
      console.error('Failed to update service template:', error);
    },
  });
};
