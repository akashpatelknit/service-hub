import { useMutation, useQueryClient } from '@tanstack/react-query';
import { serviceTemplateService } from '../../apis/services/serviceTemplateService';

export const useCreateServiceTemplate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: serviceTemplateService.createServiceTemplate,
    onSuccess: (newTemplate) => {
      // Invalidate service templates list
      queryClient.invalidateQueries({ queryKey: ['serviceTemplates'] });

      // Optionally, optimistically update cache
      // queryClient.setQueryData(queryKeys.serviceTemplates.detail(newTemplate.id), newTemplate);
    },
    onError: (error) => {
      console.error('Failed to create service template:', error);
    },
  });
};
