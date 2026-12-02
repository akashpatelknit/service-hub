import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Drawer, message } from 'antd';
import { ToolOutlined, CheckCircleOutlined, StopOutlined } from '@ant-design/icons';
import { PageHeader, StatCard, Button } from '@/components/ds';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import ServiceTable from './ServiceTable';
import ServiceForm from './ServiceForm';
import { useServices, useCreateService, useUpdateService, useDeleteService } from '../hooks/useServices';
import { useCategories } from '../hooks/useCategories';
import { useSubcategories } from '../hooks/useSubcategories';
import { useServiceGroups } from '../hooks/useServiceGroups';

// Flat, top-level management page for the catalog's leaf-level Service entities
// (e.g. "Foam-jet Service (2 ACs)") — the direct replacement for the old "Service
// Templates" page. Category/Subcategory/Service Group are filters here, not URL
// nesting, so admins don't have to drill through 3 pages just to see all services.
const ServiceScreen = () => {
  const { isMobile } = useBreakpoint();
  const [searchParams, setSearchParams] = useSearchParams();
  const serviceGroupId = searchParams.get('serviceGroup') || undefined;

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [isActive, setIsActive] = useState(undefined);
  const [search, setSearch] = useState(undefined);
  const [categoryFilter, setCategoryFilter] = useState(undefined);
  const [subcategoryFilter, setSubcategoryFilter] = useState(undefined);
  const [drawerService, setDrawerService] = useState(undefined);

  const { data: categoriesData } = useCategories({ limit: 100 });
  const { data: subcategoriesData } = useSubcategories({ limit: 100, category: categoryFilter });
  const { data: serviceGroupsData } = useServiceGroups({ limit: 100, subcategory: subcategoryFilter });

  const { data, isLoading } = useServices({
    page,
    limit,
    isActive,
    search,
    category: categoryFilter,
    subcategory: subcategoryFilter,
    serviceGroup: serviceGroupId,
  });
  const createService = useCreateService();
  const updateService = useUpdateService();
  const deleteService = useDeleteService();

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const activeCount = items.filter((item) => item.isActive).length;

  const closeDrawer = () => setDrawerService(undefined);

  const handleSubmit = async (values) => {
    try {
      if (drawerService) {
        await updateService.mutateAsync({ id: drawerService._id, payload: values });
        message.success('Service updated');
      } else {
        await createService.mutateAsync(values);
        message.success('Service created');
      }
      closeDrawer();
    } catch (error) {
      message.error(error?.message || 'Something went wrong');
    }
  };

  const handleDelete = async (record) => {
    try {
      await deleteService.mutateAsync(record._id);
      message.success('Service deleted');
    } catch (error) {
      message.error(error?.message || 'Could not delete service');
    }
  };

  const handleToggleStatus = async (record) => {
    try {
      await updateService.mutateAsync({ id: record._id, payload: { isActive: !record.isActive } });
      message.success(`Service marked ${record.isActive ? 'inactive' : 'active'}`);
    } catch (error) {
      message.error(error?.message || 'Could not update service');
    }
  };

  const clearServiceGroupFilter = () => {
    searchParams.delete('serviceGroup');
    setSearchParams(searchParams);
  };

  const serviceGroupName = serviceGroupId
    ? (serviceGroupsData?.items ?? []).find((group) => group._id === serviceGroupId)?.name
    : undefined;

  return (
    <div>
      <PageHeader
        breadcrumb={['Main Menu', 'Services']}
        title="Services"
        subtitle="Admin-authored catalog leaf — price and duration are fixed here. Vendors request to offer these."
      />

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <StatCard icon={<ToolOutlined />} label="Total Services" value={total} tone="brand" tag="Overview" caption="All services" />
        <StatCard icon={<CheckCircleOutlined />} label="Active" value={activeCount} tone="success" tag="Active" caption="This page" />
        <StatCard icon={<StopOutlined />} label="Inactive" value={items.length - activeCount} tone="danger" tag="Inactive" caption="This page" />
      </div>

      <ServiceTable
        data={items}
        loading={isLoading}
        pagination={{ currentPage: page, total, limit }}
        onPaginationChange={({ page: newPage, limit: newLimit }) => {
          setPage(newPage);
          setLimit(newLimit);
        }}
        onEdit={setDrawerService}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        categoryFilter={categoryFilter}
        onCategoryFilterChange={(value) => {
          setCategoryFilter(value);
          setSubcategoryFilter(undefined);
          setPage(1);
        }}
        categoryOptions={(categoriesData?.items ?? []).map((category) => ({ label: category.name, value: category._id }))}
        subcategoryFilter={subcategoryFilter}
        onSubcategoryFilterChange={(value) => {
          setSubcategoryFilter(value);
          setPage(1);
        }}
        subcategoryOptions={(subcategoriesData?.items ?? []).map((subcategory) => ({ label: subcategory.name, value: subcategory._id }))}
        statusFilter={isActive}
        onStatusFilterChange={(value) => {
          setIsActive(value);
          setPage(1);
        }}
        onAddService={() => setDrawerService(null)}
        serviceGroupBanner={
          serviceGroupId && (
            <div className="flex items-center gap-2 border-t border-line dark:border-line-dark pt-3 text-sm text-ink-secondary dark:text-ink-secondary-dark">
              Filtered to service group:{' '}
              <span className="font-medium text-ink-primary dark:text-ink-primary-dark">{serviceGroupName ?? serviceGroupId}</span>
              <Button variant="tertiary" tone="neutral" onClick={clearServiceGroupFilter}>
                Clear
              </Button>
            </div>
          )
        }
      />

      <Drawer
        title={drawerService ? 'Edit Service' : 'Add Service'}
        open={drawerService !== undefined}
        onClose={closeDrawer}
        width={isMobile ? '100%' : 520}
        destroyOnClose
      >
        <ServiceForm
          initialValues={drawerService}
          defaultServiceGroupId={drawerService ? undefined : serviceGroupId}
          onSubmit={handleSubmit}
          submitting={createService.isPending || updateService.isPending}
          onCancel={closeDrawer}
        />
      </Drawer>
    </div>
  );
};

export default ServiceScreen;
