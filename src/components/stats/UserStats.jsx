import { Row } from 'antd';
import StatCard from '@/components/common/StatCard';
import { UserOutlined, CheckCircleOutlined, CrownOutlined, StarOutlined } from '@ant-design/icons';

const UserStats = ({ stats }) => {
  return (
    <Row gutter={[16, 16]}>
      {/* Total Users */}
      <StatCard
        icon={UserOutlined}
        title="Total Users"
        value={stats.total}
        color="#1890ff"
        subtitle="All Registered"
        badge="Overview"
        badgeColor="blue"
      />

      {/* Verified Users */}
      <StatCard
        icon={CheckCircleOutlined}
        title="Verified Users"
        value={`${stats.verified} / ${stats.total}`}
        color="#52c41a"
        subtitle="KYC Verified"
        badge="Verified"
        badgeColor="green"
      />

      {/* Premium Members */}
      <StatCard
        icon={CrownOutlined}
        title="Premium Members"
        value={stats.premium}
        color="#faad14"
        subtitle="Subscription"
        badge="Premium"
        badgeColor="orange"
      />

      {/* Recent Joins */}
      <StatCard
        icon={StarOutlined}
        title="Recent Joins"
        value={stats.recentJoined}
        color="#722ed1"
        subtitle="Joined (7 days)"
        badge="New"
        badgeColor="purple"
      />
    </Row>
  );
};

export default UserStats;
