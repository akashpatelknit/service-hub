import { Row } from 'antd';
import StatCard from '@/components/common/StatCard';
import {
  AppstoreOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  StopOutlined,
  UnlockOutlined,
} from '@ant-design/icons';

const ServiceStats = ({ stats }) => {
  return (
    <Row gutter={[24, 24]}>
      <StatCard
        icon={AppstoreOutlined}
        title="Total Services"
        value={stats.total}
        color="#1976D2"
        subtitle="All Services"
        badge="Overview"
        badgeColor="blue"
      />

      <StatCard
        icon={CheckCircleOutlined}
        title="Active Services"
        value={stats.active}
        color="#52c41a"
        subtitle="Currently Active"
        badge="Active"
        badgeColor="green"
      />

      <StatCard
        icon={ClockCircleOutlined}
        title="Pending Approval"
        value={stats.pending}
        color="#faad14"
        subtitle="Awaiting Review"
        badge="Pending"
        badgeColor="orange"
      />

      <StatCard
        icon={StopOutlined}
        title="Blocked Services"
        value={stats.blocked}
        color="#f5222d"
        subtitle="Restricted"
        badge="Blocked"
        badgeColor="red"
      />
    </Row>
  );
};

export default ServiceStats;
