import HelmetSeo from '@/components/HelmetSeo';
import CouponContainer from '@/containers/CouponContainer';

const Coupons = () => {
  return (
    <div>
      <HelmetSeo title="Coupons" description="Manage your coupons and discounts" />
      <CouponContainer />
    </div>
  );
};

export default Coupons;
