import HelmetSeo from '@/components/HelmetSeo';
import WithdrawalContainer from '@/containers/WithdrawalContainer';

const Withdrawal = () => {
  return (
    <div>
      <HelmetSeo title="Withdrawal" description="Manage your withdrawals for your platform" />
      <WithdrawalContainer />
    </div>
  );
};

export default Withdrawal;
