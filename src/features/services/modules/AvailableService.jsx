import AvailableServiceTable from '../../../components/services/AvailableServiceTable';
import { useServiceTemplates } from '../../../hooks/queries/useServiceTemplate';

const AvailableService = () => {
  const { data, isLoading } = useServiceTemplates();
  const services = data?.services || [];
  console.log('AvailableService data:', data);
  return (
    <div>
      <AvailableServiceTable tableData={services} loading={isLoading} />
    </div>
  );
};

export default AvailableService;
