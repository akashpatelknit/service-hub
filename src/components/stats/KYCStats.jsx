import { Row } from 'antd';
import StatCard from '@/components/common/StatCard';
import { FileTextOutlined, ClockCircleOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

const KYCStats = ({ stats }) => {
  if (!stats) return null;

  return (
    <Row gutter={[16, 16]}>
      <StatCard
        icon={FileTextOutlined}
        title="Total Applications"
        value={stats.total}
        color="#1976D2"
        subtitle="All Applications"
        badge="Overview"
        badgeColor="blue"
      />
      <StatCard
        icon={ClockCircleOutlined}
        title="Awaiting Review"
        value={stats.pendingVerification}
        color="#fa8c16"
        subtitle="Submitted, needs a decision"
        badge="Pending"
        badgeColor="orange"
      />
      <StatCard
        icon={CheckCircleOutlined}
        title="Verified"
        value={stats.verified}
        color="#52c41a"
        subtitle="Approved vendors"
        badge="Verified"
        badgeColor="green"
      />
      <StatCard
        icon={CloseCircleOutlined}
        title="Rejected"
        value={stats.rejected}
        color="#f5222d"
        subtitle="Declined applications"
        badge="Rejected"
        badgeColor="red"
      />
    </Row>
  );
};

export default KYCStats;
