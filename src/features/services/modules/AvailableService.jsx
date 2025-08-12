import { useLocation, useParams } from 'react-router-dom';
import AvailableServiceTable from '../../../components/services/AvailableServiceTable';
import { useServiceTemplates } from '../../../hooks/queries/useServiceTemplate';

const AvailableService = () => {
  const { categoryId, subcategoryId } = useParams();
  const { data, isLoading } = useServiceTemplates({
    category: categoryId,
    subCategory: subcategoryId,
  });

  const services = data?.serviceTemplates || [];

  return (
    <div>
      <AvailableServiceTable
        tableData={services}
        loading={isLoading}
        categoryId={categoryId}
        subcategoryId={subcategoryId}
      />
    </div>
  );
};

export default AvailableService;
