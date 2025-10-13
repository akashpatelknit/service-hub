import { Row } from 'antd';
import StatCard from '@/components/common/StatCard';
import { WalletOutlined, DollarCircleOutlined, LockOutlined, ThunderboltOutlined } from '@ant-design/icons';

const WalletStats = ({ stats }) => {
  return (
    <Row gutter={[16, 16]}>
      {/* Total Wallets */}
      <StatCard
        icon={WalletOutlined}
        title="Total Wallets"
        value={stats.total}
        color="#1976D2"
        subtitle="All user and vendor wallets"
        badge="Overview"
        badgeColor="blue"
      />

      {/* Total Balance */}
      <StatCard
        icon={DollarCircleOutlined}
        title="Total Balance"
        value={`₹${stats.totalBalance.toLocaleString()}`}
        color="#52c41a"
        subtitle="Sum of all wallet balances"
        badge="Balance"
        badgeColor="green"
      />

      {/* Total Frozen Balance */}
      <StatCard
        icon={LockOutlined}
        title="Frozen Balance"
        value={`₹${stats.totalFrozen.toLocaleString()}`}
        color="#faad14"
        subtitle="Funds on hold or under review"
        badge="Frozen"
        badgeColor="orange"
      />

      {/* Active Wallets */}
      <StatCard
        icon={ThunderboltOutlined}
        title="Active Wallets"
        value={stats.activeWallets}
        color="#2f54eb"
        subtitle="Currently active users"
        badge="Active"
        badgeColor="blue"
      />
    </Row>
  );
};

export default WalletStats;
