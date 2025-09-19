import { Row } from 'antd';
import {
  ShoppingOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  StarOutlined,
  DollarOutlined,
  EyeOutlined,
  ShoppingCartOutlined,
  InboxOutlined,
} from '@ant-design/icons';
import StatCard from '@/components/common/StatCard';

const ProductStats = ({ stats = null, loading = false, onCardClick = null }) => {
  const dummyStats = {
    total: 1247,
    active: 892,
    inactive: 355,
    outOfStock: 67,
    featured: 124,
    totalRevenue: 485790.5,
    totalViews: 28456,
    totalOrders: 3421,
    averageRating: 4.2,
    lowStock: 45, // Products with stock < 10
    newThisMonth: 89,
    categories: 28,
  };

  const currentStats = stats || dummyStats;

  const statsConfig = [
    {
      icon: ShoppingOutlined,
      title: 'Total Products',
      value: currentStats.total,
      color: '#1976D2',
      subtitle: 'All Items',
      badge: 'Inventory',
      badgeColor: 'blue',
      onClick: onCardClick ? () => onCardClick('total') : null,
    },
    {
      icon: CheckCircleOutlined,
      title: 'Active Products',
      value: currentStats.active,
      color: '#52c41a',
      subtitle: 'Available',
      badge: 'Live',
      badgeColor: 'green',
      trend: { value: 8.2, type: 'up' },
      onClick: onCardClick ? () => onCardClick('active') : null,
    },
    {
      icon: ClockCircleOutlined,
      title: 'Inactive Products',
      value: currentStats.inactive,
      color: '#fa8c16',
      subtitle: 'Hidden',
      badge: 'Draft',
      badgeColor: 'orange',
      onClick: onCardClick ? () => onCardClick('inactive') : null,
    },
    {
      icon: InboxOutlined,
      title: 'Out of Stock',
      value: currentStats.outOfStock,
      color: '#ff4d4f',
      subtitle: 'Unavailable',
      badge: 'Alert',
      badgeColor: 'red',
      trend: { value: 12.5, type: 'down' },
      onClick: onCardClick ? () => onCardClick('outOfStock') : null,
    },
    // {
    //   icon: StarOutlined,
    //   title: 'Featured Products',
    //   value: currentStats.featured,
    //   color: '#722ed1',
    //   subtitle: 'Promoted',
    //   badge: 'Featured',
    //   badgeColor: 'purple',
    //   onClick: onCardClick ? () => onCardClick('featured') : null,
    // },
    // {
    //   icon: DollarOutlined,
    //   title: 'Total Revenue',
    //   value: currentStats.totalRevenue,
    //   color: '#52c41a',
    //   subtitle: 'Earnings',
    //   badge: 'Revenue',
    //   badgeColor: 'green',
    //   prefix: '₹',
    //   precision: 2,
    //   trend: { value: 15.3, type: 'up' },
    //   onClick: onCardClick ? () => onCardClick('revenue') : null,
    // },
    // {
    //   icon: EyeOutlined,
    //   title: 'Total Views',
    //   value: currentStats.totalViews,
    //   color: '#1890ff',
    //   subtitle: 'Impressions',
    //   badge: 'Traffic',
    //   badgeColor: 'blue',
    //   trend: { value: 5.7, type: 'up' },
    //   onClick: onCardClick ? () => onCardClick('views') : null,
    // },
    // {
    //   icon: ShoppingCartOutlined,
    //   title: 'Total Orders',
    //   value: currentStats.totalOrders,
    //   color: '#fa541c',
    //   subtitle: 'Purchases',
    //   badge: 'Orders',
    //   badgeColor: 'orange',
    //   trend: { value: 22.1, type: 'up' },
    //   onClick: onCardClick ? () => onCardClick('orders') : null,
    // },
  ];

  return (
    <Row gutter={[24, 24]}>
      {statsConfig.map((config, index) => (
        <StatCard key={index} {...config} loading={loading} />
      ))}
    </Row>
  );
};

export const ProductStatsCompact = ({ stats = null, loading = false, onCardClick = null }) => {
  const dummyStats = {
    total: 1247,
    active: 892,
    totalRevenue: 485790.5,
    totalOrders: 3421,
  };

  const currentStats = stats || dummyStats;

  const compactStatsConfig = [
    {
      icon: ShoppingOutlined,
      title: 'Total Products',
      value: currentStats.total,
      color: '#1976D2',
      subtitle: 'All Items',
      badge: 'Inventory',
      badgeColor: 'blue',
      colProps: { xs: 24, sm: 12, lg: 6 },
    },
    {
      icon: CheckCircleOutlined,
      title: 'Active Products',
      value: currentStats.active,
      color: '#52c41a',
      subtitle: 'Available',
      badge: 'Live',
      badgeColor: 'green',
      trend: { value: 8.2, type: 'up' },
      colProps: { xs: 24, sm: 12, lg: 6 },
    },
    {
      icon: DollarOutlined,
      title: 'Total Revenue',
      value: currentStats.totalRevenue,
      color: '#52c41a',
      subtitle: 'Earnings',
      badge: 'Revenue',
      badgeColor: 'green',
      prefix: '₹',
      precision: 2,
      trend: { value: 15.3, type: 'up' },
      colProps: { xs: 24, sm: 12, lg: 6 },
    },
    {
      icon: ShoppingCartOutlined,
      title: 'Total Orders',
      value: currentStats.totalOrders,
      color: '#fa541c',
      subtitle: 'Purchases',
      badge: 'Orders',
      badgeColor: 'orange',
      trend: { value: 22.1, type: 'up' },
      colProps: { xs: 24, sm: 12, lg: 6 },
    },
  ];

  return (
    <Row gutter={[24, 24]}>
      {compactStatsConfig.map((config, index) => (
        <StatCard
          key={index}
          {...config}
          loading={loading}
          onClick={onCardClick ? () => onCardClick(config.title.toLowerCase().replace(/\s+/g, '_')) : null}
        />
      ))}
    </Row>
  );
};

export default ProductStats;
