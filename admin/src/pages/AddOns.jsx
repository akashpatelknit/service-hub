import HelmetSeo from '@/components/HelmetSeo';
import { AddOnScreen } from '@/features/service-catalog';

const AddOns = () => {
  return (
    <div>
      <HelmetSeo title="Add-Ons" description="Manage your add-ons for your platform" />
      <AddOnScreen />
    </div>
  );
};

export default AddOns;
