import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/table/DataTable';
import { Button, Drawer, message, Select, Space } from 'antd';
import ServiceTemplatesStats from '@/components/stats/ServiceTemplatesStats';
import useServiceTemplateContainer from '@/hooks/services/useServiceTemplates';

import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { useDataFetch } from '@/hooks/useData';
import { useMutate } from '@/hooks/useMutate';
import { ENDPOINTS } from '@/apis/endpoints';
import AssignAddonForm from '@/components/forms/AssingAddonForm';
import { useEffect, useState } from 'react';
import CreateServiceTemplate from '@/components/services/CreateServiceTemplate';

const ServiceTemplatesContainer = () => {
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    sortBy: 'createdAt',
    sortOrder: 'desc',
    category: null,
    subCategory: null,
  });

  const { data, isLoading, refetch } = useDataFetch(ENDPOINTS.SERVICE_TEMPLATES.ALL_TEMPLATES, {
    params: filters,
    invalidateKey: 'service-templates',
  });

  const { columns, toggleModal, isOpen, selectedTemplate, setSelectedTemplate, isAddOnOpen, toggleAddOn } =
    useServiceTemplateContainer(refetch);

  const { data: addonData, loading: addonLoading } = useDataFetch(ENDPOINTS.ADDON.INDEX, {
    invalidateKey: 'addons',
  });

  const { data: categoriesOptions } = useDataFetch(ENDPOINTS.OPTIONS.CATEGORIES);
  const { data: subCategoriesOptions } = useDataFetch(ENDPOINTS.OPTIONS.SUB_CATEGORIES(filters.category || undefined));

  const { mutate } = useMutate('POST', {
    onSuccess: () => {
      message.success('Add-on assign successfully');
      refetch();
    },
    onError: () => {
      message.error(`Failed to assign add-on`);
    },
  });

  const [selectedAddOn, setSelectedAddOn] = useState([]);

  const tableData = data?.serviceTemplates || [];
  const addons = addonData || [];

  useEffect(() => {
    setSelectedAddOn(selectedTemplate?.serviceAddOns || []);
  }, [selectedTemplate]);

  const stats = {
    total: data?.statistics?.total || 0,
    active: data?.statistics?.active || 0,
    inactive: tableData.filter((t) => !t.isActive).length,
    isDeleted: tableData.filter((t) => t.isDeleted).length,
    avgPrice:
      tableData.length > 0
        ? Math.round(tableData.reduce((sum, t) => sum + (t.pricingGuidelines?.basePrice || 0), 0) / tableData.length)
        : 0,
  };

  const handleAddonToggle = (addonId) => {
    setSelectedAddOn((prev) => (prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]));
  };

  const handleSubmit = async () => {
    const payload = {
      serviceTemplateId: selectedTemplate?._id,
      addOnIds: selectedAddOn,
    };

    await mutate({
      endpoint: ENDPOINTS.ADDON.ASSIGN_TO_TEMPLATE,
      data: payload,
    });
    refetch();
    setSelectedAddOn([]);
    toggleAddOn();
  };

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
        title="Service Templates"
        subtitle="Manage service templates, pricing, and availability"
        actions={
          <Space>
            <Button icon={<ReloadOutlined />} loading={isLoading}>
              Refresh
            </Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => toggleModal()}>
              Add Template
            </Button>
          </Space>
        }
      />

      <ServiceTemplatesStats stats={stats} />

      <div className="grid grid-cols-4 gap-4">
        <Select
          options={categoriesOptions}
          className="w-full"
          placeholder="Select category"
          onChange={(value) => setFilters({ ...filters, category: value })}
          value={filters.category}
          allowClear
          showSearch
        />
        <Select
          options={subCategoriesOptions}
          className="w-full"
          placeholder="Select subcategory"
          onChange={(value) => setFilters({ ...filters, subCategory: value })}
          value={filters.subCategory}
          allowClear
          showSearch
        />

        <Select
          options={[{
            label:""
          }]}
        
        />

      </div>

      <DataTable
        tableData={tableData}
        columns={columns}
        loading={isLoading}
        isScroll={false}
        size="small"
        pagination={data?.pagination}
        onPaginationChange={handlePaginationChange}
      />

      <Drawer
        title={selectedTemplate ? 'Update Service Template' : 'Add Service Template'}
        open={isOpen}
        onClose={toggleModal}
        width={800}
      >
        <CreateServiceTemplate
          data={selectedTemplate}
          onSubmit={() => {
            toggleModal();
            setSelectedTemplate(null);
            refetch();
          }}
        />
      </Drawer>

      <Drawer
        title={`Assign AddOns for ${selectedTemplate?.title}`}
        open={isAddOnOpen}
        onClose={toggleAddOn}
        width={500}
        footer={
          <Button type="primary" className="w-full" onClick={handleSubmit} disabled={selectedAddOn.length === 0}>
            Assign Addons
          </Button>
        }
      >
        <AssignAddonForm
          addons={addons}
          loading={addonLoading}
          selectedAddOn={selectedAddOn}
          onToggle={handleAddonToggle}
        />
      </Drawer>
    </div>
  );
};

export default ServiceTemplatesContainer;
