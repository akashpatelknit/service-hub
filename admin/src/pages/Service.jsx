import HelmetSeo from '@/components/HelmetSeo';
import { ServiceScreen } from '@/features/service-catalog';

const Service = () => {
  return (
    <div>
      <HelmetSeo title="Services" description="Manage your service catalog services" />
      <ServiceScreen />
    </div>
  );
};

export default Service;
