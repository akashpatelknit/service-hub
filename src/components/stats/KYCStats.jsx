import { Row } from 'antd';
import StatCard from '@/components/common/StatCard';
import {
  FileTextOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  EyeOutlined,
  DollarOutlined,
  WarningOutlined,
} from '@ant-design/icons';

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
        title="Pending Review"
        value={stats.pending}
        color="#fa8c16"
        subtitle="Awaiting Verification"
        badge="Pending"
        badgeColor="orange"
      />
      <StatCard
        icon={CheckCircleOutlined}
        title="Approved"
        value={stats.approved}
        color="#52c41a"
        subtitle="Verified Accounts"
        badge="Approved"
        badgeColor="green"
      />
      {/* <StatCard
        icon={EyeOutlined}
        title="Under Review"
        value={stats.underReview}
        color="#722ed1"
        subtitle="Manual Checking"
        badge="Review"
        badgeColor="purple"
      /> */}
      <StatCard
        icon={DollarOutlined}
        title="Payment Verified"
        value={stats.paymentVerified}
        color="#13c2c2"
        subtitle="Transaction Confirmed"
        badge="Payment"
        badgeColor="cyan"
      />
      {/* <StatCard
        icon={WarningOutlined}
        title="High Risk"
        value={stats.highRisk}
        color="#ff4d4f"
        subtitle="Flagged Accounts"
        badge="Risk"
        badgeColor="red"
      /> */}
    </Row>
  );
};

export default KYCStats;
