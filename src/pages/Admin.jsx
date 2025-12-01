import HelmetSeo from '@/components/HelmetSeo';
import AdminContainer from '@/containers/AdminContainer';

const Admin = () => {
  return (
    <div>
      <HelmetSeo title="Admins" description="Manage admin users, permissions, and location access" />
      <AdminContainer />
    </div>
  );
};

export default Admin;
