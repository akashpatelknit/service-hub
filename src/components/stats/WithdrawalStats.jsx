import { Row } from 'antd';
import StatCard from '@/components/common/StatCard';
import {
  DollarCircleOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  FundOutlined,
} from '@ant-design/icons';

const WithdrawalStats = ({ stats }) => {
  if (!stats) return null;

  return (
    <Row gutter={[16, 16]}>
      {/* <StatCard
        icon={FundOutlined}
        title="Total Requests"
        value={stats.totalRequests}
        color="#1976D2"
        subtitle="All Withdrawal Requests"
        badge="Overview"
        badgeColor="blue"
      /> */}

      <StatCard
        icon={DollarCircleOutlined}
        title="Total Amount"
        value={`₹${stats.totalAmount?.toLocaleString('en-IN')}`}
        color="#faad14"
        subtitle="Requested Amount"
        badge="Amount"
        badgeColor="orange"
      />

      <StatCard
        icon={ClockCircleOutlined}
        title="Pending Requests"
        value={stats.totalPending}
        color="#fa8c16"
        subtitle="Awaiting Approval"
        badge="Pending"
        badgeColor="orange"
      />

      <StatCard
        icon={CheckCircleOutlined}
        title="Approved Requests"
        value={stats.totalApproved}
        color="#52c41a"
        subtitle="Approved by Admin"
        badge="Approved"
        badgeColor="green"
      />

      <StatCard
        icon={CloseCircleOutlined}
        title="Rejected Requests"
        value={stats.totalRejected}
        color="#ff4d4f"
        subtitle="Rejected by Admin"
        badge="Rejected"
        badgeColor="red"
      />
    </Row>
  );
};

export default WithdrawalStats;
