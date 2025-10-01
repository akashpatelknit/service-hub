import { Row } from 'antd';
import StatCard from '@/components/common/StatCard';
import { AppstoreOutlined, CheckCircleOutlined, StopOutlined, BarChartOutlined } from '@ant-design/icons';

const AddonStats = ({ stats }) => {
  return (
    <Row gutter={[24, 24]}>
      {/* Total Addons */}
      <StatCard
        icon={AppstoreOutlined}
        title="Total Addons"
        value={stats.total}
        color="#1976D2"
        subtitle="All Addons"
        badge="Overview"
        badgeColor="blue"
      />

      {/* Active */}
      <StatCard
        icon={CheckCircleOutlined}
        title="Active Addons"
        value={stats.active}
        color="#52c41a"
        subtitle="Enabled"
        badge="Active"
        badgeColor="green"
      />

      {/* Inactive */}
      <StatCard
        icon={StopOutlined}
        title="Inactive Addons"
        value={stats.inactive}
        color="#faad14"
        subtitle="Disabled"
        badge="Inactive"
        badgeColor="orange"
      />

      {/* Completeness */}
      <StatCard
        icon={BarChartOutlined}
        title="Completeness"
        value={`${stats.completenessStats.average}%`}
        color="#2f54eb"
        subtitle=""
        badge="Quality"
        badgeColor="blue"
      />
    </Row>
  );
};

export default AddonStats;
