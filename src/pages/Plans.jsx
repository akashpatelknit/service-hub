import HelmetSeo from '@/components/HelmetSeo';
import MembershipPlanContainer from '@/containers/MembershipPlanContainer';

const Plans = () => {
  return (
    <div>
      <HelmetSeo title="Plans" description="Manage your membership plans" />
      <MembershipPlanContainer />
    </div>
  );
};

export default Plans;
