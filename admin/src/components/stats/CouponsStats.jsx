import { Row } from 'antd';
import StatCard from '@/components/common/StatCard';
import {
  GiftOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  StopOutlined,
  BarChartOutlined,
  PercentageOutlined,
} from '@ant-design/icons';

const CouponsStats = ({ stats }) => {
  return (
    <Row gutter={[16, 16]}>
      {/* Total Coupons */}
      <StatCard
        icon={GiftOutlined}
        title="Total Coupons"
        value={stats.total}
        color="#1976D2"
        subtitle="All coupons in system"
        badge="Overview"
        badgeColor="blue"
      />

      {/* Active Coupons */}
      <StatCard
        icon={CheckCircleOutlined}
        title="Active Coupons"
        value={stats.active}
        color="#52c41a"
        subtitle="Currently valid"
        badge="Active"
        badgeColor="green"
      />

      {/* Expired Coupons */}
      {/* <StatCard
        icon={ClockCircleOutlined}
        title="Expired Coupons"
        value={stats.expired}
        color="#faad14"
        subtitle="Past expiry date"
        badge="Expired"
        badgeColor="orange"
      /> */}

      {/* Used-Up Coupons */}
      {/* <StatCard
        icon={StopOutlined}
        title="Used-Up Coupons"
        value={stats.usedUp}
        color="#ff4d4f"
        subtitle="Usage limit reached"
        badge="Used-Up"
        badgeColor="red"
      /> */}

      {/* Total Usage */}
      <StatCard
        icon={PercentageOutlined}
        title="Total Usage"
        value={stats.totalUsage}
        color="#722ed1"
        subtitle="Number of redemptions"
        badge="Usage"
        badgeColor="purple"
      />

      {/* Average Usage Rate */}
      <StatCard
        icon={BarChartOutlined}
        title="Avg. Usage Rate"
        value={`${stats.averageUsageRate}%`}
        color="#2f54eb"
        subtitle="Avg. redemption %"
        badge="Performance"
        badgeColor="blue"
      />
    </Row>
  );
};

export default CouponsStats;
