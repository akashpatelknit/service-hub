import { Row } from 'antd';
import StatCard from '@/components/common/StatCard';
import { AppstoreOutlined, CheckCircleOutlined, ShoppingOutlined, ToolOutlined } from '@ant-design/icons';

const CategoryStates = ({ stats }) => {
  return (
    <Row gutter={[24, 24]}>
      <StatCard
        icon={AppstoreOutlined}
        title="Total Categories"
        value={stats.total}
        color="#1976D2"
        subtitle="All Types"
        badge="Overview"
        badgeColor="blue"
      />

      <StatCard
        icon={CheckCircleOutlined}
        title="Active Categories"
        value={stats.active}
        color="#52c41a"
        subtitle="Available"
        badge="Active"
        badgeColor="green"
      />

      <StatCard
        icon={ToolOutlined}
        title="Service Categories"
        value={stats.service}
        color="#1890ff"
        subtitle="Services"
        badge="Service"
        badgeColor="blue"
      />

      <StatCard
        icon={ShoppingOutlined}
        title="Product Categories"
        value={stats.product}
        color="#52c41a"
        subtitle="Products"
        badge="Product"
        badgeColor="green"
      />
    </Row>
  );
};

export default CategoryStates;
