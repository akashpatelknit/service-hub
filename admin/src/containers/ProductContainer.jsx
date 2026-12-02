import PageHeader from '@/components/common/PageHeader';
import ProductForm from '@/components/product/ProductForm';
import ProductStats from '@/components/product/ProductStats';
import DataTable from '@/components/table/DataTable';
import useProductContainer from '@/hooks/products/useProductContainer';
import { useDataFetch } from '@/hooks/useData';
import { Button, Drawer, Modal } from 'antd';

import { FilterOutlined, PlusOutlined, SyncOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { ENDPOINTS } from '@/apis/endpoints';
import RatingsDisplay from '@/components/modals/RatingsDisplay';
import ModalTitle from '@/components/wrapper/modal-title-wrapper';
import ModalContentWrapper from '@/components/wrapper/modal-content-wrapper';

const ProductContainer = () => {
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const { data, isLoading, refetch } = useDataFetch(ENDPOINTS.PRODUCTS.ALL_PRODUCTS, {
    invalidateKey: 'products',
    params: filters,
  });
  const { columns, isOpen, toggleModal, isOpenRating, toggleModalRating, selectedProduct, setSelectedProduct } =
    useProductContainer(refetch);
  const tableData = data?.products || [];

  const stats = data?.statistics;

  const handlePaginationChange = ({ page, limit }) => {
    setFilters((prev) => ({
      ...prev,
      page,
      limit,
    }));
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Products"
        subtitle="Manage your product listings"
        actions={
          <div className="space-x-2">
            <Button icon={<SyncOutlined />} onClick={() => refetch()}>
              Refresh
            </Button>
            <Button type="primary" onClick={toggleModal}>
              <PlusOutlined /> Add Product
            </Button>
          </div>
        }
      />
      <ProductStats stats={stats} />

      <DataTable
        tableData={tableData}
        columns={columns}
        loading={isLoading}
        pagination={data?.pagination}
        onPaginationChange={handlePaginationChange}
      />

      <Drawer
        title="Create New Product"
        closable={{ 'aria-label': 'Close Button' }}
        open={isOpen}
        onClose={() => {
          setSelectedProduct(null);
          toggleModal();
        }}
        width={820}
      >
        <ProductForm
          onClose={toggleModal}
          productDetails={selectedProduct}
          onSubmit={() => {
            refetch();
            toggleModal();
            setSelectedProduct(null);
          }}
        />
      </Drawer>
      <Modal
        title={<ModalTitle title="Customer Reviews" />}
        open={isOpenRating}
        onCancel={toggleModalRating}
        footer={null}
        width={1000}
      >
        <ModalContentWrapper>
          <RatingsDisplay itemId={selectedProduct?.id} onClose={toggleModalRating} />
        </ModalContentWrapper>
      </Modal>
    </div>
  );
};

export default ProductContainer;
