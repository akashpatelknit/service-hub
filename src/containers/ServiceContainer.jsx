import { ENDPOINTS } from '@/apis/endpoints';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/table/DataTable';
import { useDataFetch } from '@/hooks/useData';
import { Button, Space } from 'antd';
import { SyncOutlined } from '@ant-design/icons';
import useServiceContainer from '@/hooks/services/useServiceContainer';
import ServiceStats from '@/components/stats/ServiceStats';
import { useMutate } from '@/hooks/useMutate';

const ServiceContainer = ({ type }) => {
  const { data, isLoading, refetch } = useDataFetch(ENDPOINTS.SERVICE_TEMPLATES.ALL_SERVICES, {
    invalidateKey: 'service-templates',
    params: {
      status: type,
      isDeleted: false,
    },
  });
  const { columns } = useServiceContainer({ type, refetch });

  const tableData = data?.services || [];

  const stats = {
    total: tableData.length,
    active: tableData.filter((service) => service.isActive).length,
    approved: tableData.filter((service) => service.status === 'approved').length,
    pending: tableData.filter((service) => service.status === 'pending').length,
    blocked: tableData.filter((service) => service.isBlocked).length,
    available: tableData.filter((service) => service.availability?.isAvailable).length,
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Service Management"
        subtitle="Create, edit, and manage vendor services"
        actions={
          <Space>
            <Button icon={<SyncOutlined />} onClick={() => refetch()}>
              Refresh
            </Button>
            {/* <Button icon={<FilterOutlined />} onClick={() => console.log('Filter clicked')}>
              Filter
            </Button> */}
          </Space>
        }
      />
      <ServiceStats stats={stats} />
      <DataTable tableData={tableData} columns={columns} loading={isLoading} />
    </div>
  );
};

export default ServiceContainer;
