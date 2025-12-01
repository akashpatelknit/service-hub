import HelmetSeo from '@/components/HelmetSeo';
import ServiceContainer from '@/containers/ServiceContainer';

const Service = ({ type }) => {
  return (
    <div>
      <HelmetSeo title={`Services`} description={`Manage your ${type?.toLowerCase() || 'services'}`} />
      <ServiceContainer type={type} />
    </div>
  );
};

export default Service;
