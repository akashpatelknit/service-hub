import HelmetSeo from '@/components/HelmetSeo';
import { ServiceGroupScreen } from '@/features/service-catalog';

const ServiceGroup = () => {
  return (
    <div>
      <HelmetSeo title="Service Groups" description="Manage your service catalog service groups" />
      <ServiceGroupScreen />
    </div>
  );
};

export default ServiceGroup;
