import HelmetSeo from '@/components/HelmetSeo';
import MemberShipContainer from '@/containers/MemberShipContainer';

const Membership = ({ type }) => {
  return (
    <div>
      <HelmetSeo title={`Membership`} description={`Manage your ${type?.toLowerCase() || 'memberships'}`} />
      <MemberShipContainer type={type} />
    </div>
  );
};

export default Membership;
