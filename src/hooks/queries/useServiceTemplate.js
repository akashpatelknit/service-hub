import { useQuery } from '@tanstack/react-query';
import { serviceTemplateService } from '../../apis/services/serviceTemplateService';

export const useServiceTemplates = (filters = {}) => {
  return useQuery({
    queryKey: ['serviceTemplates', filters],
    queryFn: () => serviceTemplateService.getAllServiceTemplates(filters),
    enabled: true,
  });
};

export const useServiceTemplateByVendor = (id) => {
  return useQuery({
    queryKey: ['serviceTemplate', id],
    queryFn: () => serviceTemplateService.getServiceRequestByVendor(id),
    enabled: !!id,
  });
};

export const useAllServiceRequests = (filters = {}) => {
  return useQuery({
    queryKey: ['serviceRequests', filters],
    queryFn: () => serviceTemplateService.getAllServiceRequest(filters),
    enabled: true,
  });
};
