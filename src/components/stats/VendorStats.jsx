import { Row } from 'antd';
import StatCard from '@/components/common/StatCard';
import { TeamOutlined, CheckCircleOutlined, SafetyOutlined, WifiOutlined } from '@ant-design/icons';

const VendorStats = ({ stats }) => {
  return (
    <Row gutter={[16, 16]}>
      {/* Total Vendors */}
      <StatCard
        icon={TeamOutlined}
        title="Total Vendors"
        value={stats.total || 0}
        color="#1976D2"
        subtitle="All Vendors"
        badge="Overview"
        badgeColor="blue"
      />

      {/* Active Vendors */}
      {/* <StatCard
        icon={CheckCircleOutlined}
        title="Active Vendors"
        value={stats.active}
        color="#52c41a"
        subtitle="Currently Active"
        badge="Active"
        badgeColor="green"
      /> */}

      {/* Verified */}
      <StatCard
        icon={SafetyOutlined}
        title="Verified"
        value={stats.verified}
        color="#52c41a"
        subtitle="Verified Vendors"
        badge="Verified"
        badgeColor="green"
      />

      {/* KYC Verified */}
      <StatCard
        icon={SafetyOutlined}
        title="KYC Verified"
        value={stats.kycVerified || 0}
        color="#722ed1"
        subtitle="KYC Completed"
        badge="KYC"
        badgeColor="purple"
      />

      {/* Online Now */}
      <StatCard
        icon={WifiOutlined}
        title="Online Now"
        value={stats.online}
        color="#52c41a"
        subtitle="Currently Online"
        badge="Online"
        badgeColor="green"
      />

      {/* Available */}
      {/* <StatCard
        icon={CheckCircleOutlined}
        title="Available"
        value={stats.available}
        color="#1976D2"
        subtitle="Ready to Work"
        badge="Available"
        badgeColor="blue"
      /> */}
    </Row>
  );
};

export default VendorStats;
