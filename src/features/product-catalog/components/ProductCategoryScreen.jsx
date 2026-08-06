import { useState } from 'react';
import { Drawer, message } from 'antd';
import { AppstoreOutlined, CheckCircleOutlined, StopOutlined } from '@ant-design/icons';
import { PageHeader, StatCard } from '@/components/ds';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import ProductCategoryTable from './ProductCategoryTable';
import ProductCategoryForm from './ProductCategoryForm';
import {
  useProductCategories,
  useCreateProductCategory,
  useUpdateProductCategory,
  useDeleteProductCategory,
} from '../hooks/useProductCategories';

const ProductCategoryScreen = () => {
  const { isMobile } = useBreakpoint();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [isActive, setIsActive] = useState(undefined);
  const [drawerCategory, setDrawerCategory] = useState(undefined); // undefined = closed, null = create, object = edit

  const { data, isLoading } = useProductCategories({ page, limit, isActive });
  const createCategory = useCreateProductCategory();
  const updateCategory = useUpdateProductCategory();
  const deleteCategory = useDeleteProductCategory();

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const activeCount = items.filter((item) => item.isActive).length;

  const closeDrawer = () => setDrawerCategory(undefined);

  const handleSubmit = async (values) => {
    try {
      if (drawerCategory) {
        await updateCategory.mutateAsync({ id: drawerCategory._id, payload: values });
        message.success('Product category updated');
      } else {
        await createCategory.mutateAsync(values);
        message.success('Product category created');
      }
      closeDrawer();
    } catch (error) {
      message.error(error?.message || 'Something went wrong');
    }
  };

  const handleDelete = async (record) => {
    try {
      await deleteCategory.mutateAsync(record._id);
      message.success('Product category deleted');
    } catch (error) {
      message.error(error?.message || 'Could not delete product category');
    }
  };

  const handleToggleStatus = async (record) => {
    try {
      await updateCategory.mutateAsync({ id: record._id, payload: { isActive: !record.isActive } });
      message.success(`Product category marked ${record.isActive ? 'inactive' : 'active'}`);
    } catch (error) {
      message.error(error?.message || 'Could not update product category');
    }
  };

  return (
    <div>
      <PageHeader
        breadcrumb={['Main Menu', 'Products', 'Product Categories']}
        title="Product Categories"
        subtitle="Top-level groupings products are organized under — separate from the service catalog's categories"
      />

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <StatCard icon={<AppstoreOutlined />} label="Total Categories" value={total} tone="brand" tag="Overview" caption="All categories" />
        <StatCard icon={<CheckCircleOutlined />} label="Active" value={activeCount} tone="success" tag="Active" caption="This page" />
        <StatCard icon={<StopOutlined />} label="Inactive" value={items.length - activeCount} tone="danger" tag="Inactive" caption="This page" />
      </div>

      <ProductCategoryTable
        data={items}
        loading={isLoading}
        pagination={{ currentPage: page, total, limit }}
        onPaginationChange={({ page: newPage, limit: newLimit }) => {
          setPage(newPage);
          setLimit(newLimit);
        }}
        onEdit={setDrawerCategory}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
        statusFilter={isActive}
        onStatusFilterChange={(value) => {
          setIsActive(value);
          setPage(1);
        }}
        onAddCategory={() => setDrawerCategory(null)}
      />

      <Drawer
        title={drawerCategory ? 'Edit Product Category' : 'Add Product Category'}
        open={drawerCategory !== undefined}
        onClose={closeDrawer}
        width={isMobile ? '100%' : 480}
        destroyOnClose
      >
        <ProductCategoryForm
          initialValues={drawerCategory}
          onSubmit={handleSubmit}
          submitting={createCategory.isPending || updateCategory.isPending}
          onCancel={closeDrawer}
        />
      </Drawer>
    </div>
  );
};

export default ProductCategoryScreen;
