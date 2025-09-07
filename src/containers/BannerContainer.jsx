import { ENDPOINTS } from '@/apis/endpoints';
import PageHeader from '@/components/common/PageHeader';
import BannerForm from '@/components/forms/BannerForm';
import DataTable from '@/components/table/DataTable';
import useBannerContainer from '@/hooks/banner/useBannerContainer';
import { useDataFetch } from '@/hooks/useData';
import { Button, Drawer } from 'antd';

const BannerContainer = () => {
  const { columns, selectedBanner, setSelectedBanner, toggleModal, isOpen } = useBannerContainer();
  const { data } = useDataFetch(ENDPOINTS.BANNER.INDEX, {
    invalidateKey: 'banner',
  });

  const tableData = data?.banners || [];
  return (
    <div>
      <PageHeader
        title="Banner Management"
        subtitle="Manage your banners"
        actions={
          <Button type="primary" onClick={toggleModal}>
            Add Banner
          </Button>
        }
      />
      <DataTable tableData={tableData} columns={columns} loading={false} />

      <Drawer
        title="Create New Product"
        open={isOpen}
        onClose={() => {
          setSelectedBanner(null);
          toggleModal();
        }}
        width={820}
      >
        <BannerForm />
      </Drawer>
    </div>
  );
};

export default BannerContainer;
