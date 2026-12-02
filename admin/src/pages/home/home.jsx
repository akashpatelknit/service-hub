import { useState } from 'react';
import dayjs from 'dayjs';
import { useQueryClient } from '@tanstack/react-query';
import { ReloadOutlined } from '@ant-design/icons';
import { PageHeader, Button } from '@/components/ds';
import DateRange from '@/components/common/DateRange';
import HelmetSeo from '@/components/HelmetSeo';
import { DashboardOverviewScreen } from '@/features/dashboard-overview';

const HomePage = () => {
  const [dateRange, setDateRange] = useState([dayjs().subtract(6, 'day').startOf('day'), dayjs().endOf('day')]);
  const queryClient = useQueryClient();

  return (
    <div className="flex min-h-screen w-full flex-col gap-6">
      <HelmetSeo
        title="ServiceHub Admin Panel"
        description="Monitor platform activity, manage vendors, customers, and services"
      />
      <PageHeader
        title="ServiceHub Admin Panel"
        subtitle="Monitor platform activity, manage vendors, customers, and services"
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              icon={<ReloadOutlined />}
              onClick={() => queryClient.invalidateQueries({ queryKey: ['dashboard-overview'] })}
            >
              Refresh
            </Button>
            <DateRange dateRange={dateRange} setDateRange={setDateRange} />
          </div>
        }
      />
      <DashboardOverviewScreen dateFrom={dateRange[0].toISOString()} dateTo={dateRange[1].toISOString()} />
    </div>
  );
};

export default HomePage;
