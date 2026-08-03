import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Drawer, message } from 'antd';
import { FolderOutlined, CheckCircleOutlined, StopOutlined } from '@ant-design/icons';
import { PageHeader, StatCard } from '@/components/ds';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import CatalogBreadcrumb from './CatalogBreadcrumb';
import ServiceGroupTable from './ServiceGroupTable';
import ServiceGroupForm from './ServiceGroupForm';
import {
  useServiceGroups,
  useCreateServiceGroup,
  useUpdateServiceGroup,
  useDeleteServiceGroup,
} from '../hooks/useServiceGroups';
import { useSubcategory } from '../hooks/useSubcategories';

const ServiceGroupScreen = () => {
  const { isMobile } = useBreakpoint();
  const { categoryId, subcategoryId } = useParams();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [isActive, setIsActive] = useState(undefined);
  const [drawerServiceGroup, setDrawerServiceGroup] = useState(undefined);

  const { data: subcategory } = useSubcategory(subcategoryId);
  const { data, isLoading } = useServiceGroups({ page, limit, isActive, subcategory: subcategoryId });
  const createServiceGroup = useCreateServiceGroup();
  const updateServiceGroup = useUpdateServiceGroup();
  const deleteServiceGroup = useDeleteServiceGroup();

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const activeCount = items.filter((item) => item.isActive).length;

  const closeDrawer = () => setDrawerServiceGroup(undefined);

  const handleSubmit = async (values) => {
    try {
      if (drawerServiceGroup) {
        await updateServiceGroup.mutateAsync({ id: drawerServiceGroup._id, payload: values });
        message.success('Service group updated');
      } else {
        await createServiceGroup.mutateAsync(values);
        message.success('Service group created');
      }
      closeDrawer();
    } catch (error) {
      message.error(error?.message || 'Something went wrong');
    }
  };

  const handleDelete = async (record) => {
    try {
      await deleteServiceGroup.mutateAsync(record._id);
      message.success('Service group deleted');
    } catch (error) {
      message.error(error?.message || 'Could not delete service group');
    }
  };

  const handleToggleStatus = async (record) => {
    try {
      await updateServiceGroup.mutateAsync({ id: record._id, payload: { isActive: !record.isActive } });
      message.success(`Service group marked ${record.isActive ? 'inactive' : 'active'}`);
    } catch (error) {
      message.error(error?.message || 'Could not update service group');
    }
  };

  return (
    <div>
      <CatalogBreadcrumb categoryId={categoryId} subcategoryId={subcategoryId} />
      <PageHeader
        title={subcategory ? `${subcategory.name} — Service Groups` : 'Service Groups'}
        subtitle="Third level of the catalog hierarchy"
      />

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <StatCard icon={<FolderOutlined />} label="Total Service Groups" value={total} tone="brand" tag="Overview" caption="All service groups" />
        <StatCard icon={<CheckCircleOutlined />} label="Active" value={activeCount} tone="success" tag="Active" caption="This page" />
        <StatCard icon={<StopOutlined />} label="Inactive" value={items.length - activeCount} tone="danger" tag="Inactive" caption="This page" />
      </div>

      <ServiceGroupTable
        data={items}
        loading={isLoading}
        pagination={{ currentPage: page, total, limit }}
        onPaginationChange={({ page: newPage, limit: newLimit }) => {
          setPage(newPage);
          setLimit(newLimit);
        }}
        onEdit={setDrawerServiceGroup}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
        statusFilter={isActive}
        onStatusFilterChange={(value) => {
          setIsActive(value);
          setPage(1);
        }}
        onAddServiceGroup={() => setDrawerServiceGroup(null)}
      />

      <Drawer
        title={drawerServiceGroup ? 'Edit Service Group' : 'Add Service Group'}
        open={drawerServiceGroup !== undefined}
        onClose={closeDrawer}
        width={isMobile ? '100%' : 480}
        destroyOnClose
      >
        <ServiceGroupForm
          initialValues={drawerServiceGroup}
          defaultSubcategoryId={subcategoryId}
          onSubmit={handleSubmit}
          submitting={createServiceGroup.isPending || updateServiceGroup.isPending}
          onCancel={closeDrawer}
        />
      </Drawer>
    </div>
  );
};

export default ServiceGroupScreen;
