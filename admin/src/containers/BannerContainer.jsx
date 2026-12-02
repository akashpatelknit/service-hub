import { ENDPOINTS } from '@/apis/endpoints';
import PageHeader from '@/components/common/PageHeader';
import BannerForm from '@/components/forms/BannerForm';
import DataTable from '@/components/table/DataTable';
import useBannerContainer from '@/hooks/banner/useBannerContainer';
import { useDataFetch } from '@/hooks/useData';
import { Button, Drawer, Space } from 'antd';
import { PlusOutlined, SyncOutlined } from '@ant-design/icons';
import HelmetSeo from '@/components/HelmetSeo';

const BannerContainer = () => {
  const { data, isLoading, refetch } = useDataFetch(ENDPOINTS.BANNER.INDEX, {
    invalidateKey: 'banner',
  });
  const { columns, selectedBanner, setSelectedBanner, toggleModal, isOpen } = useBannerContainer(refetch);

  const tableData = data?.banners || [];

  return (
    <div className="space-y-6">
      <HelmetSeo title="Banner" description="Manage your banners for your platform" />
      <PageHeader
        title="Banner Management"
        subtitle="Create, edit, and organize banners for your platform"
        actions={
          <Space>
            <Button icon={<SyncOutlined />} onClick={refetch}>
              Refresh
            </Button>
            <Button type="primary" onClick={toggleModal} icon={<PlusOutlined />}>
              Add Banner
            </Button>
          </Space>
        }
      />

      <DataTable tableData={tableData} columns={columns} loading={isLoading} isScroll={false} />

      <Drawer
        title={selectedBanner ? 'Edit Banner' : 'Create New Banner'}
        open={isOpen}
        onClose={() => {
          setSelectedBanner(null);
          toggleModal();
        }}
        width={700}
        destroyOnClose
        maskClosable={false}
      >
        <BannerForm
          initialValues={selectedBanner}
          mode={selectedBanner ? 'edit' : 'create'}
          onSubmit={() => {
            refetch();
            toggleModal();
            setSelectedBanner(null);
          }}
        />
      </Drawer>
    </div>
  );
};

export default BannerContainer;
