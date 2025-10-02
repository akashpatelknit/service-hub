import SubCategoryContainer from '@/containers/SubCategoryContainer';

const SubCategory = ({ type }) => {
  return (
    <div>
      <SubCategoryContainer type={type} />
    </div>
  );
};

export default SubCategory;
