import { useQuery } from '@tanstack/react-query';
import { serviceTemplateService } from '../../apis/services/serviceTemplateService';

export const useServiceTemplates = (filters = {}) => {
  return useQuery({
    queryKey: ['serviceTemplates', filters],
    queryFn: () => serviceTemplateService.getAllServiceTemplates(filters),
    enabled: true,
  });
};

export const useServiceTemplateById = (id) => {
  return useQuery({
    queryKey: ['serviceTemplate', id],
    queryFn: () => serviceTemplateService.getServiceTemplateById(id),
    enabled: !!id,
  });
};

export const useServiceTemplateByVendor = (id) => {
  return useQuery({
    queryKey: ['serviceTemplate', id],
    queryFn: () => serviceTemplateService.getServiceRequestByVendor(id),
    enabled: !!id,
  });
};

// service requests

export const useGetAllServices = (filters = {}) => {
  return useQuery({
    queryKey: ['allServices', filters],
    queryFn: () => serviceTemplateService.getAllServices(filters),
    enabled: true,
  });
};

export const useGetServiceRequestById = (id) => {
  return useQuery({
    queryKey: ['serviceRequest', id],
    queryFn: () => serviceTemplateService.getServiceRequestById(id),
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
