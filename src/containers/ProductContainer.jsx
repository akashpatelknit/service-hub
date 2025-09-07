import PageHeader from '@/components/common/PageHeader';
import ProductForm from '@/components/product/ProductForm';
import DataTable from '@/components/table/DataTable';
import useProductContainer from '@/hooks/products/useProductContainer';
import { useDataFetch } from '@/hooks/useData';
import { Button, Drawer } from 'antd';

const ProductContainer = () => {
  const { columns, isOpen, toggleModal, selectedProduct, setSelectedProduct } = useProductContainer();
  const { data, isLoading, refetch } = useDataFetch('/products', {
    invalidateKey: 'products',
  });

  const tableData = data?.products || [];

  return (
    <div>
      <PageHeader
        title="Products"
        subtitle="Manage your product listings"
        actions={
          <Button type="primary" onClick={toggleModal}>
            Add Product
          </Button>
        }
      />
      <DataTable tableData={tableData} columns={columns} loading={isLoading} />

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
    </div>
  );
};

export default ProductContainer;
