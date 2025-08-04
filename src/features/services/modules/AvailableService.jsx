import AvailableServiceTable from '../../../components/services/AvailableServiceTable';
import { useServiceTemplates } from '../../../hooks/queries/useServiceTemplate';

const AvailableService = () => {
  const { data, isLoading } = useServiceTemplates();
  const services = data?.services || [];

  return (
    <div>
      <AvailableServiceTable tableData={services} loading={isLoading} />
    </div>
  );
};

export default AvailableService;
