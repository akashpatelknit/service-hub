import HelmetSeo from '@/components/HelmetSeo';
import { CategoryScreen } from '@/features/service-catalog';

const Category = () => {
  return (
    <div>
      <HelmetSeo title="Categories" description="Manage your service catalog categories" />
      <CategoryScreen />
    </div>
  );
};

export default Category;
