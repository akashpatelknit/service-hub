import HelmetSeo from '@/components/HelmetSeo';
import ServiceTemplatesContainer from '@/containers/ServiceTemplatesContainer';

const ServiceTemplates = () => {
  return (
    <div>
      <HelmetSeo title="Service Templates" description="Manage your service templates" />
      <ServiceTemplatesContainer />
    </div>
  );
};

export default ServiceTemplates;
