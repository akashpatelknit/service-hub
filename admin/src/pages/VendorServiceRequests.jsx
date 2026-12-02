import HelmetSeo from '@/components/HelmetSeo';
import { VendorServiceRequestsScreen } from '@/features/service-catalog';

const VendorServiceRequests = () => {
  return (
    <div>
      <HelmetSeo title="Vendor Service Requests" description="Review vendor requests to offer catalog services" />
      <VendorServiceRequestsScreen />
    </div>
  );
};

export default VendorServiceRequests;
