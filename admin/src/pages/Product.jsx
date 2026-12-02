import HelmetSeo from '@/components/HelmetSeo';
import ProductContainer from '@/containers/ProductContainer';

const Product = () => {
  return (
    <div>
      <HelmetSeo title="Products" description="Manage your products and services" />
      <ProductContainer />
    </div>
  );
};

export default Product;
