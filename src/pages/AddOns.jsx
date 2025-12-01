import HelmetSeo from '@/components/HelmetSeo';
import AddOnsContainer from '@/containers/AddOnsContainer';

const AddOns = () => {
  return (
    <div>
      <HelmetSeo title="Add-Ons" description="Manage your add-ons for your platform" />
      <AddOnsContainer />
    </div>
  );
};

export default AddOns;
