import HelmetSeo from '@/components/HelmetSeo';
import { SubCategoryScreen } from '@/features/service-catalog';

const SubCategory = () => {
  return (
    <div>
      <HelmetSeo title="Subcategories" description="Manage your service catalog subcategories" />
      <SubCategoryScreen />
    </div>
  );
};

export default SubCategory;
