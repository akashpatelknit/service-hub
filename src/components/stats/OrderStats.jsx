import StatCard from '@/components/common/StatCard';
import { Row } from 'antd';
import { ShoppingCartOutlined, ClockCircleOutlined, CheckCircleOutlined } from '@ant-design/icons';

const OrderStats = ({ stats }) => {
  return (
    <Row gutter={[16, 16]}>
      <StatCard
        icon={ShoppingCartOutlined}
        title="Total Orders"
        value={stats?.total || 0}
        color="#1976D2"
        badge={'Overall'}
        // subtitle="Overall"
      />

      <StatCard
        icon={ClockCircleOutlined}
        title="Pending Orders"
        value={stats?.pending || 0}
        color="#fa8c16"
        badge="In Progress"
        badgeColor="orange"
        subtitle="Status"
        trend={{ value: 12, type: 'up' }}
      />

      <StatCard
        icon={CheckCircleOutlined}
        title="Delivered Orders"
        value={stats?.delivered || 0}
        color="#52c41a"
        badge="Completed"
        badgeColor="green"
        subtitle="Success"
      />

      <StatCard
        icon={<span style={{ fontWeight: 'bold' }}>₹</span>}
        title="Total Revenue"
        value={stats?.revenue || 0}
        color="#52c41a"
        badge="Earnings"
        badgeColor="green"
        subtitle="Income"
        precision={2}
        prefix="₹"
      />
    </Row>
  );
};

export default OrderStats;
