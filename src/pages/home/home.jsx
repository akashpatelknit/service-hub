import PageHeader from '@/components/common/PageHeader';
import AdminDashboardStats from '../../components/ServicePerformanceCard';
import { Button, Space } from 'antd';
import { PlusOutlined, SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import DateRange from '@/components/common/DateRange';
import HelmetSeo from '@/components/HelmetSeo';

const HomePage = () => {
  return (
    <div className="w-full flex flex-col gap-4 min-h-screen">
      <HelmetSeo
        title="ServiceHub Admin Panel"
        description="Monitor platform activity, manage vendors, customers, and services"
      />
      <PageHeader
        title="ServiceHub Admin Panel"
        subtitle="Monitor platform activity, manage vendors, customers, and services"
        actions={
          <Space>
            <Button icon={<ReloadOutlined />}>Refresh</Button>
            <DateRange />
          </Space>
        }
      />
      <AdminDashboardStats />
    </div>
  );
};

export default HomePage;
