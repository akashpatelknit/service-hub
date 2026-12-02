import { useState } from 'react';
import { Drawer, message } from 'antd';
import { AppstoreOutlined, CheckCircleOutlined, StopOutlined } from '@ant-design/icons';
import { PageHeader, StatCard } from '@/components/ds';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import ProductTable from './ProductTable';
import ProductForm from './ProductForm';
import { useProducts, useCreateProduct, useUpdateProduct, useDeleteProduct } from '../hooks/useProducts';
import { useProductCategories } from '../hooks/useProductCategories';

const ProductScreen = () => {
  const { isMobile } = useBreakpoint();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [search, setSearch] = useState(undefined);
  const [category, setCategory] = useState(undefined);
  const [isActive, setIsActive] = useState(undefined);
  const [drawerProduct, setDrawerProduct] = useState(undefined); // undefined = closed, null = create, object = edit

  const { data, isLoading } = useProducts({ page, limit, search, category, isActive });
  const { data: categoriesData } = useProductCategories({ limit: 100, isActive: 'true' });
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const activeCount = items.filter((item) => item.isActive).length;
  const categoryOptions = (categoriesData?.items ?? []).map((c) => ({ label: c.name, value: c._id }));

  const closeDrawer = () => setDrawerProduct(undefined);

  const handleSubmit = async (values) => {
    try {
      if (drawerProduct) {
        await updateProduct.mutateAsync({ id: drawerProduct._id, payload: values });
        message.success('Product updated');
      } else {
        await createProduct.mutateAsync(values);
        message.success('Product created');
      }
      closeDrawer();
    } catch (error) {
      message.error(error?.message || 'Something went wrong');
    }
  };

  const handleDelete = async (record) => {
    try {
      await deleteProduct.mutateAsync(record._id);
      message.success('Product deleted');
    } catch (error) {
      message.error(error?.message || 'Could not delete product');
    }
  };

  const handleToggleStatus = async (record) => {
    try {
      await updateProduct.mutateAsync({ id: record._id, payload: { isActive: !record.isActive } });
      message.success(`Product marked ${record.isActive ? 'inactive' : 'active'}`);
    } catch (error) {
      message.error(error?.message || 'Could not update product');
    }
  };

  return (
    <div>
      <PageHeader breadcrumb={['Main Menu', 'Products']} title="Products" subtitle="Sellable products shown in the customer catalog and cart" />

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <StatCard icon={<AppstoreOutlined />} label="Total Products" value={total} tone="brand" tag="Overview" caption="All products" />
        <StatCard icon={<CheckCircleOutlined />} label="Active" value={activeCount} tone="success" tag="Active" caption="This page" />
        <StatCard icon={<StopOutlined />} label="Inactive" value={items.length - activeCount} tone="danger" tag="Inactive" caption="This page" />
      </div>

      <ProductTable
        data={items}
        loading={isLoading}
        pagination={{ currentPage: page, total, limit }}
        onPaginationChange={({ page: newPage, limit: newLimit }) => {
          setPage(newPage);
          setLimit(newLimit);
        }}
        searchValue={search}
        onSearch={(value) => {
          setSearch(value);
          setPage(1);
        }}
        categoryFilter={category}
        onCategoryFilterChange={(value) => {
          setCategory(value);
          setPage(1);
        }}
        categoryOptions={categoryOptions}
        statusFilter={isActive}
        onStatusFilterChange={(value) => {
          setIsActive(value);
          setPage(1);
        }}
        onEdit={setDrawerProduct}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
        onAddProduct={() => setDrawerProduct(null)}
      />

      <Drawer
        title={drawerProduct ? 'Edit Product' : 'Add Product'}
        open={drawerProduct !== undefined}
        onClose={closeDrawer}
        width={isMobile ? '100%' : 520}
        destroyOnClose
      >
        <ProductForm
          initialValues={drawerProduct}
          onSubmit={handleSubmit}
          submitting={createProduct.isPending || updateProduct.isPending}
          onCancel={closeDrawer}
        />
      </Drawer>
    </div>
  );
};

export default ProductScreen;
