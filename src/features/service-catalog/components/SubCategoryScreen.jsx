import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Drawer, message } from 'antd';
import { TagsOutlined, CheckCircleOutlined, StopOutlined } from '@ant-design/icons';
import { PageHeader, StatCard } from '@/components/ds';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import CatalogBreadcrumb from './CatalogBreadcrumb';
import SubCategoryTable from './SubCategoryTable';
import SubCategoryForm from './SubCategoryForm';
import { useSubcategories, useCreateSubcategory, useUpdateSubcategory, useDeleteSubcategory } from '../hooks/useSubcategories';
import { useCategory } from '../hooks/useCategories';

const SubCategoryScreen = () => {
  const { isMobile } = useBreakpoint();
  const { categoryId } = useParams();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [isActive, setIsActive] = useState(undefined);
  const [drawerSubcategory, setDrawerSubcategory] = useState(undefined);

  const { data: category } = useCategory(categoryId);
  const { data, isLoading } = useSubcategories({ page, limit, isActive, category: categoryId });
  const createSubcategory = useCreateSubcategory();
  const updateSubcategory = useUpdateSubcategory();
  const deleteSubcategory = useDeleteSubcategory();

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const activeCount = items.filter((item) => item.isActive).length;

  const closeDrawer = () => setDrawerSubcategory(undefined);

  const handleSubmit = async (values) => {
    try {
      if (drawerSubcategory) {
        await updateSubcategory.mutateAsync({ id: drawerSubcategory._id, payload: values });
        message.success('Subcategory updated');
      } else {
        await createSubcategory.mutateAsync(values);
        message.success('Subcategory created');
      }
      closeDrawer();
    } catch (error) {
      message.error(error?.message || 'Something went wrong');
    }
  };

  const handleDelete = async (record) => {
    try {
      await deleteSubcategory.mutateAsync(record._id);
      message.success('Subcategory deleted');
    } catch (error) {
      message.error(error?.message || 'Could not delete subcategory');
    }
  };

  const handleToggleStatus = async (record) => {
    try {
      await updateSubcategory.mutateAsync({ id: record._id, payload: { isActive: !record.isActive } });
      message.success(`Subcategory marked ${record.isActive ? 'inactive' : 'active'}`);
    } catch (error) {
      message.error(error?.message || 'Could not update subcategory');
    }
  };

  return (
    <div>
      <CatalogBreadcrumb categoryId={categoryId} />
      <PageHeader
        title={category ? `${category.name} — Subcategories` : 'Subcategories'}
        subtitle="Second level of the catalog hierarchy"
      />

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <StatCard icon={<TagsOutlined />} label="Total Subcategories" value={total} tone="brand" tag="Overview" caption="All subcategories" />
        <StatCard icon={<CheckCircleOutlined />} label="Active" value={activeCount} tone="success" tag="Active" caption="This page" />
        <StatCard icon={<StopOutlined />} label="Inactive" value={items.length - activeCount} tone="danger" tag="Inactive" caption="This page" />
      </div>

      <SubCategoryTable
        data={items}
        loading={isLoading}
        categoryId={categoryId}
        pagination={{ currentPage: page, total, limit }}
        onPaginationChange={({ page: newPage, limit: newLimit }) => {
          setPage(newPage);
          setLimit(newLimit);
        }}
        onEdit={setDrawerSubcategory}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
        statusFilter={isActive}
        onStatusFilterChange={(value) => {
          setIsActive(value);
          setPage(1);
        }}
        onAddSubcategory={() => setDrawerSubcategory(null)}
      />

      <Drawer
        title={drawerSubcategory ? 'Edit Subcategory' : 'Add Subcategory'}
        open={drawerSubcategory !== undefined}
        onClose={closeDrawer}
        width={isMobile ? '100%' : 480}
        destroyOnClose
      >
        <SubCategoryForm
          initialValues={drawerSubcategory}
          defaultCategoryId={categoryId}
          onSubmit={handleSubmit}
          submitting={createSubcategory.isPending || updateSubcategory.isPending}
          onCancel={closeDrawer}
        />
      </Drawer>
    </div>
  );
};

export default SubCategoryScreen;
