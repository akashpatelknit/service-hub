import { useState } from 'react';
import { Drawer, message } from 'antd';
import { AppstoreOutlined, CheckCircleOutlined, StopOutlined } from '@ant-design/icons';
import { PageHeader, StatCard } from '@/components/ds';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import CategoryTable from './CategoryTable';
import CategoryForm from './CategoryForm';
import { useCategories, useCreateCategory, useUpdateCategory, useDeleteCategory } from '../hooks/useCategories';

const CategoryScreen = () => {
  const { isMobile } = useBreakpoint();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [isActive, setIsActive] = useState(undefined);
  const [drawerCategory, setDrawerCategory] = useState(undefined); // undefined = closed, null = create, object = edit

  const { data, isLoading } = useCategories({ page, limit, isActive });
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  const deleteCategory = useDeleteCategory();

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const activeCount = items.filter((item) => item.isActive).length;

  const closeDrawer = () => setDrawerCategory(undefined);

  const handleSubmit = async (values) => {
    try {
      if (drawerCategory) {
        await updateCategory.mutateAsync({ id: drawerCategory._id, payload: values });
        message.success('Category updated');
      } else {
        await createCategory.mutateAsync(values);
        message.success('Category created');
      }
      closeDrawer();
    } catch (error) {
      message.error(error?.message || 'Something went wrong');
    }
  };

  const handleDelete = async (record) => {
    try {
      await deleteCategory.mutateAsync(record._id);
      message.success('Category deleted');
    } catch (error) {
      message.error(error?.message || 'Could not delete category');
    }
  };

  const handleToggleStatus = async (record) => {
    try {
      await updateCategory.mutateAsync({ id: record._id, payload: { isActive: !record.isActive } });
      message.success(`Category marked ${record.isActive ? 'inactive' : 'active'}`);
    } catch (error) {
      message.error(error?.message || 'Could not update category');
    }
  };

  return (
    <div>
      <PageHeader
        breadcrumb={['Main Menu', 'Categories']}
        title="Categories"
        subtitle="Top-level groupings for the service catalog"
      />

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <StatCard icon={<AppstoreOutlined />} label="Total Categories" value={total} tone="brand" tag="Overview" caption="All categories" />
        <StatCard icon={<CheckCircleOutlined />} label="Active" value={activeCount} tone="success" tag="Active" caption="This page" />
        <StatCard icon={<StopOutlined />} label="Inactive" value={items.length - activeCount} tone="danger" tag="Inactive" caption="This page" />
      </div>

      <CategoryTable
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
        title={drawerCategory ? 'Edit Category' : 'Add Category'}
        open={drawerCategory !== undefined}
        onClose={closeDrawer}
        width={isMobile ? '100%' : 480}
        destroyOnClose
      >
        <CategoryForm
          initialValues={drawerCategory}
          onSubmit={handleSubmit}
          submitting={createCategory.isPending || updateCategory.isPending}
          onCancel={closeDrawer}
        />
      </Drawer>
    </div>
  );
};

export default CategoryScreen;
