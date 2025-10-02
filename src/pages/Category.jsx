import CategoryContainer from '@/containers/CategoryContainer';

const Category = ({ type }) => {
  return (
    <div>
      <CategoryContainer type={type} />
    </div>
  );
};

export default Category;
