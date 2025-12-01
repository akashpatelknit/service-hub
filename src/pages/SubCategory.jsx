import HelmetSeo from '@/components/HelmetSeo';
import SubCategoryContainer from '@/containers/SubCategoryContainer';

const SubCategory = ({ type }) => {
  return (
    <div>
      <HelmetSeo title={`Sub-Categories`} description={`Manage your ${type?.toLowerCase() || 'sub-categories'}`} />
      <SubCategoryContainer type={type} />
    </div>
  );
};

export default SubCategory;
