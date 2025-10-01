import ServiceContainer from '@/containers/ServiceContainer';

const Service = ({ type }) => {
  return (
    <div>
      <ServiceContainer type={type} />
    </div>
  );
};

export default Service;
