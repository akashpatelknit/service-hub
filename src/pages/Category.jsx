import HelmetSeo from '@/components/HelmetSeo';
import CategoryContainer from '@/containers/CategoryContainer';

const Category = ({ type }) => {
  return (
    <div>
      <HelmetSeo title={`Categories`} description={`Manage your ${type?.toLowerCase() || 'categories'}`} />
      <CategoryContainer type={type} />
    </div>
  );
};

export default Category;
