import HelmetSeo from '@/components/HelmetSeo';
import UserContainer from '@/containers/UserContainer';

const User = () => {
  return (
    <div>
      <HelmetSeo title="Users" description="Manage platform users, verifications, and user analytics" />
      <UserContainer />
    </div>
  );
};

export default User;
