import { Row } from 'antd';
import StatCard from '@/components/common/StatCard';
import { CloseCircleOutlined, CheckCircleOutlined, SettingOutlined, ToolOutlined } from '@ant-design/icons';

const ServiceTemplatesStats = ({ stats }) => {
  return (
    <Row gutter={[24, 24]}>
      <StatCard
        icon={SettingOutlined}
        title="Total Templates"
        value={stats.total}
        color="#1976D2"
        subtitle="All Templates"
        badge="Overview"
        badgeColor="blue"
      />
      <StatCard
        icon={CheckCircleOutlined}
        title="Active Templates"
        value={stats.active}
        color="#52c41a"
        subtitle="Available"
        badge="Active"
        badgeColor="green"
      />
      <StatCard
        icon={CloseCircleOutlined}
        title="Inactive Templates"
        value={stats.inactive}
        color="#ff4d4f"
        subtitle="Unavailable"
        badge="Inactive"
        badgeColor="red"
      />
      <StatCard
        icon={SettingOutlined}
        title="Average Price"
        value={`₹${stats.avgPrice}`}
        color="#faad14"
        subtitle="Price Range"
        badge="Pricing"
        badgeColor="orange"
      />
    </Row>
  );
};

export default ServiceTemplatesStats;
