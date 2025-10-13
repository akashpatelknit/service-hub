import { Row } from 'antd';
import StatCard from '@/components/common/StatCard';
import {
  BankOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  StarOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';

const BankDetailsStats = ({ stats }) => {
  return (
    <Row gutter={[16, 16]}>
      {/* Total Bank Details */}
      <StatCard
        icon={BankOutlined}
        title="Total Bank Details"
        value={stats.total}
        color="#1976D2"
        subtitle="All linked bank accounts"
        badge="Overview"
        badgeColor="blue"
      />

      {/* Verified Accounts */}
      <StatCard
        icon={CheckCircleOutlined}
        title="Verified"
        value={stats.verified}
        color="#52c41a"
        subtitle="Verification completed"
        badge="Verified"
        badgeColor="green"
      />

      {/* Pending Verification */}
      <StatCard
        icon={ClockCircleOutlined}
        title="Pending Verification"
        value={stats.pending}
        color="#faad14"
        subtitle="Awaiting approval"
        badge="Pending"
        badgeColor="orange"
      />

      {/* Primary Accounts */}
      <StatCard
        icon={StarOutlined}
        title="Primary Accounts"
        value={stats.primary}
        color="#722ed1"
        subtitle="Default accounts"
        badge="Primary"
        badgeColor="purple"
      />

      {/* Active Accounts */}
      {/* <StatCard
        icon={ThunderboltOutlined}
        title="Active Accounts"
        value={stats.active}
        color="#2f54eb"
        subtitle="Currently active"
        badge="Active"
        badgeColor="blue"
      /> */}
    </Row>
  );
};

export default BankDetailsStats;
