import { useState } from 'react';
import { Drawer, message } from 'antd';
import { GiftOutlined, CheckCircleOutlined, StopOutlined } from '@ant-design/icons';
import { PageHeader, StatCard } from '@/components/ds';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import AddOnTable from './AddOnTable';
import AddOnForm from './AddOnForm';
import { useAddOns, useCreateAddOn, useUpdateAddOn, useDeleteAddOn } from '../hooks/useAddOns';
import { useServices } from '../hooks/useServices';

const AddOnScreen = () => {
  const { isMobile } = useBreakpoint();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [isActive, setIsActive] = useState(undefined);
  const [serviceFilter, setServiceFilter] = useState(undefined);
  const [drawerAddOn, setDrawerAddOn] = useState(undefined);

  const { data: servicesData } = useServices({ limit: 100 });
  const { data, isLoading } = useAddOns({ page, limit, isActive, service: serviceFilter });
  const createAddOn = useCreateAddOn();
  const updateAddOn = useUpdateAddOn();
  const deleteAddOn = useDeleteAddOn();

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const activeCount = items.filter((item) => item.isActive).length;

  const closeDrawer = () => setDrawerAddOn(undefined);

  const handleSubmit = async (values) => {
    try {
      if (drawerAddOn) {
        await updateAddOn.mutateAsync({ id: drawerAddOn._id, payload: values });
        message.success('Add-on updated');
      } else {
        await createAddOn.mutateAsync(values);
        message.success('Add-on created');
      }
      closeDrawer();
    } catch (error) {
      message.error(error?.message || 'Something went wrong');
    }
  };

  const handleDelete = async (record) => {
    try {
      await deleteAddOn.mutateAsync(record._id);
      message.success('Add-on deleted');
    } catch (error) {
      message.error(error?.message || 'Could not delete add-on');
    }
  };

  const handleToggleStatus = async (record) => {
    try {
      await updateAddOn.mutateAsync({ id: record._id, payload: { isActive: !record.isActive } });
      message.success(`Add-on marked ${record.isActive ? 'inactive' : 'active'}`);
    } catch (error) {
      message.error(error?.message || 'Could not update add-on');
    }
  };

  return (
    <div>
      <PageHeader
        breadcrumb={['Main Menu', 'Add-ons']}
        title="Add-ons"
        subtitle="Optional extras linked to a Service or Service Group"
      />

      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <StatCard icon={<GiftOutlined />} label="Total Add-ons" value={total} tone="brand" tag="Overview" caption="All add-ons" />
        <StatCard icon={<CheckCircleOutlined />} label="Active" value={activeCount} tone="success" tag="Active" caption="This page" />
        <StatCard icon={<StopOutlined />} label="Inactive" value={items.length - activeCount} tone="danger" tag="Inactive" caption="This page" />
      </div>

      <AddOnTable
        data={items}
        loading={isLoading}
        pagination={{ currentPage: page, total, limit }}
        onPaginationChange={({ page: newPage, limit: newLimit }) => {
          setPage(newPage);
          setLimit(newLimit);
        }}
        onEdit={setDrawerAddOn}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
        serviceFilter={serviceFilter}
        onServiceFilterChange={(value) => {
          setServiceFilter(value);
          setPage(1);
        }}
        serviceOptions={(servicesData?.items ?? []).map((service) => ({ label: service.name, value: service._id }))}
        statusFilter={isActive}
        onStatusFilterChange={(value) => {
          setIsActive(value);
          setPage(1);
        }}
        onAddAddOn={() => setDrawerAddOn(null)}
      />

      <Drawer
        title={drawerAddOn ? 'Edit Add-on' : 'Add Add-on'}
        open={drawerAddOn !== undefined}
        onClose={closeDrawer}
        width={isMobile ? '100%' : 480}
        destroyOnClose
      >
        <AddOnForm
          initialValues={drawerAddOn}
          onSubmit={handleSubmit}
          submitting={createAddOn.isPending || updateAddOn.isPending}
          onCancel={closeDrawer}
        />
      </Drawer>
    </div>
  );
};

export default AddOnScreen;
