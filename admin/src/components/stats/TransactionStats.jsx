import { Row } from 'antd';
import StatCard from '@/components/common/StatCard';
import {
  DollarCircleOutlined,
  SafetyOutlined,
  WarningOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';

const TransactionStats = ({ statistics }) => (
  <Row gutter={[16, 16]}>
    {/* Total Volume */}
    <StatCard
      icon={DollarCircleOutlined}
      title="Total Volume"
      value={statistics.volume?.totalVolume || 0}
      color="#1976D2"
      subtitle="Overall Transactions"
      badge="Volume"
      badgeColor="blue"
    />

    {/* Successful */}
    <StatCard
      icon={CheckCircleOutlined}
      title="Successful"
      value={`${statistics.successful || 0} / ${statistics.total || 0}`}
      color="#52c41a"
      subtitle="Completed Payments"
      badge="Success"
      badgeColor="green"
    />

    {/* Failed */}
    {/* <StatCard
      icon={CloseCircleOutlined}
      title="Failed"
      value={statistics.failed || 0}
      color="#ff4d4f"
      subtitle="Failed Transactions"
      badge="Failed"
      badgeColor="red"
    /> */}

    {/* Pending */}
    <StatCard
      icon={ClockCircleOutlined}
      title="Pending"
      value={statistics.pending || 0}
      color="#faad14"
      subtitle="In Progress"
      badge="Pending"
      badgeColor="orange"
    />

    {/* KYC Payments */}
    <StatCard
      icon={SafetyOutlined}
      title="KYC Payments"
      value={statistics.kyc || 0}
      color="#13c2c2"
      subtitle="Verified Transactions"
      badge="KYC"
      badgeColor="cyan"
    />
    {/* 
    Flagged
    <StatCard
      icon={WarningOutlined}
      title="Flagged"
      value={statistics.flagged || 0}
      color="#f5222d"
      subtitle="Needs Review"
      badge="Flagged"
      badgeColor="red"
    /> */}
  </Row>
);

export default TransactionStats;
