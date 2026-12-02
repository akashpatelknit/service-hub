import { Row } from 'antd';
import StatCard from '@/components/common/StatCard';
import {
  TeamOutlined,
  CrownOutlined,
  UserOutlined,
  LockOutlined,
  CheckCircleOutlined,
  EnvironmentOutlined,
  SafetyOutlined,
  GlobalOutlined,
} from '@ant-design/icons';

const AdminStats = ({ stats }) => {
  return (
    <Row gutter={[16, 16]}>
      {/* Total Admins */}
      <StatCard
        icon={TeamOutlined}
        title="Total Admins"
        value={stats.total}
        color="#1976D2"
        subtitle="All Admin Users"
        badge="Overview"
        badgeColor="blue"
      />

      {/* Full Admins */}
      <StatCard
        icon={CrownOutlined}
        title="Full Admins"
        value={stats.fullAdmins}
        color="#faad14"
        subtitle="Unrestricted Access"
        badge="Full Access"
        badgeColor="gold"
      />

      {/* Sub Admins */}
      <StatCard
        icon={UserOutlined}
        title="Sub Admins"
        value={stats.subAdmins}
        color="#722ed1"
        subtitle="Limited Access"
        badge="Restricted"
        badgeColor="purple"
      />

      {/* Active */}
      <StatCard
        icon={CheckCircleOutlined}
        title="Active Admins"
        value={stats.active}
        color="#52c41a"
        subtitle={`${stats.blocked} Blocked`}
        badge="Status"
        badgeColor="green"
      />

      {/* All Location Access */}
      {/* <StatCard
        icon={GlobalOutlined}
        title="All Locations"
        value={stats.withAllLocationAccess}
        color="#13c2c2"
        subtitle="Global Access"
        badge="Locations"
        badgeColor="cyan"
      /> */}

      {/* Location Based */}
      {/* <StatCard
        icon={EnvironmentOutlined}
        title="Location Based"
        value={stats.locationBased}
        color="#2f54eb"
        subtitle="Specific Locations"
        badge="Regional"
        badgeColor="blue"
      /> */}

      {/* Products Permission */}
      {/* <StatCard
        icon={SafetyOutlined}
        title="Products Access"
        value={stats.permissionStats.products}
        color="#eb2f96"
        subtitle="Product Management"
        badge="Permission"
        badgeColor="magenta"
      /> */}

      {/* Blocked */}
      {/* <StatCard
        icon={LockOutlined}
        title="Blocked Admins"
        value={stats.blocked}
        color="#ff4d4f"
        subtitle="Suspended Access"
        badge="Security"
        badgeColor="red"
      /> */}
    </Row>
  );
};

export default AdminStats;
