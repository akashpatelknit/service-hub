import HelmetSeo from '@/components/HelmetSeo';
import { CustomerScreen } from '@/features/customer-management';

const Customers = () => {
  return (
    <div>
      <HelmetSeo title="Customers" description="View and manage registered customers" />
      <CustomerScreen />
    </div>
  );
};

export default Customers;
