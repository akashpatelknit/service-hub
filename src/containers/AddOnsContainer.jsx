import { ENDPOINTS } from '@/apis/endpoints';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/table/DataTable';
import { useDataFetch } from '@/hooks/useData';
import { Button, Space, Row, Col, Input, Select, Drawer, Modal, Upload, message } from 'antd';
import { PlusOutlined, ReloadOutlined, UploadOutlined } from '@ant-design/icons';
import useAddOnContainer from '@/hooks/addOns/useAddOnContainer';
import AddOnForm from '@/components/forms/AddOnForm';
import AddonStats from '@/components/stats/AddonStats';
import { useEffect, useState } from 'react';
import { useMutate } from '@/hooks/useMutate';

const { Search } = Input;
const { Option } = Select;

const AddOnContainer = () => {
  const [uploadOpen, setUploadOpen] = useState(false);
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    sortBy: 'createdAt',
    sortOrder: 'desc',
    search: '',
  });
  const { data, isLoading, refetch } = useDataFetch(ENDPOINTS.ADDON.INDEX, {
    invalidateKey: 'addons',
    params: filters,
  });

  const { mutateAsync: uploadExcel } = useMutate('POST', {
    onSuccess: () => {
      message.success('Add-Ons imported successfully');
    },
  });

  const { columns, selectedAddOn, setSelectedAddOn, toggleModal, isOpen } = useAddOnContainer(refetch);

  const tableData = data?.addOns || [];

  useEffect(() => {
    const handler = setTimeout(() => {
      refetch();
    }, 300);

    return () => clearTimeout(handler);
  }, [filters.search, refetch]);

  const stats = {
    total: tableData.length,
    active: tableData.filter((a) => a.isActive && !a.isDeleted).length,
    inactive: tableData.filter((a) => !a.isActive && !a.isDeleted).length,
    deleted: tableData.filter((a) => a.isDeleted).length,
    withImages: tableData.filter((a) => a.images && a.images.length > 0).length,
    withTemplates: tableData.filter((a) => a.serviceTemplates && a.serviceTemplates.length > 0).length,
    withTags: tableData.filter((a) => a.tags && a.tags.length > 0).length,
    totalImages: tableData.reduce((sum, a) => sum + (a.images?.length || 0), 0),
    totalTemplates: tableData.reduce((sum, a) => sum + (a.serviceTemplates?.length || 0), 0),
    averagePrice:
      tableData.length > 0
        ? Math.round(tableData.reduce((sum, a) => sum + (a.pricing?.price || 0), 0) / tableData.length)
        : 0,
    priceRange: {
      min: tableData.length > 0 ? Math.min(...tableData.map((a) => a.pricing?.price || 0)) : 0,
      max: tableData.length > 0 ? Math.max(...tableData.map((a) => a.pricing?.price || 0)) : 0,
    },
    currencyBreakdown: tableData.reduce((acc, a) => {
      const currency = a.pricing?.currency || 'INR';
      acc[currency] = (acc[currency] || 0) + 1;
      return acc;
    }, {}),
    completenessStats: (() => {
      const scores = tableData.map((a) => {
        const hasTemplates = a.serviceTemplates && a.serviceTemplates.length > 0;
        const hasImages = a.images && a.images.length > 0;
        const hasDescription = a.description && a.description.length > 10;
        const hasTags = a.tags && a.tags.length > 0;
        const completenessScore = [hasTemplates, hasImages, hasDescription, hasTags, a.isActive].filter(Boolean).length;
        return Math.round((completenessScore / 5) * 100);
      });

      return {
        excellent: scores.filter((s) => s >= 80).length,
        good: scores.filter((s) => s >= 60 && s < 80).length,
        needsImprovement: scores.filter((s) => s < 60).length,
        average: scores.length > 0 ? Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length) : 0,
      };
    })(),
  };

  const handlePaginationChange = ({ page, limit }) => {
    setFilters((prev) => ({
      ...prev,
      page,
      limit,
    }));
  };

  const handleExcelUpload = async ({ file }) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      await uploadExcel({ endpoint: ENDPOINTS.ADDON.UPLOAD, data: formData });
    } catch (err) {
      console.error('Failed to upload file:', err);
    }
  };

  return (
    <div className="addon-container space-y-4">
      <PageHeader
        title="Add-On Management"
        subtitle="Manage service add-ons, pricing, and availability"
        actions={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={refetch} loading={isLoading}>
              Refresh
            </Button>

            {/* 
               import from excel file 
            */}

            <Button type="dashed" icon={<UploadOutlined />} onClick={() => setUploadOpen(true)}>
              Import Add-Ons
            </Button>

            <Button type="primary" icon={<PlusOutlined />} onClick={toggleModal}>
              Add New Add-On
            </Button>
          </Space>
        }
      />

      <AddonStats stats={stats} />
      {/* Search and Filters */}
      <Row gutter={[16, 16]}>
        <Col xs={24} md={6}>
          <Search
            placeholder="Search add-ons by name or description"
            allowClear
            size="middle"
            // prefix={<SearchOutlined />}
            // onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            onSearch={(value) => setFilters({ ...filters, search: value })}
          />
        </Col>
        <Col xs={24} md={4}>
          <Select
            placeholder="Filter by Status"
            allowClear
            style={{ width: '100%' }}
            size="middle"
            onChange={(value) => setFilters({ ...filters, status: value })}
          >
            <Option value="active">Active</Option>
            <Option value="inactive">Inactive</Option>
            {/* <Option value="deleted">Deleted</Option> */}
          </Select>
        </Col>
        <Col xs={24} md={4}>
          <Select
            placeholder="Price Range"
            allowClear
            style={{ width: '100%' }}
            size="middle"
            onChange={(value) => setFilters({ ...filters, priceRange: value })}
          >
            <Option value="0-500">₹0 - ₹500</Option>
            <Option value="500-1000">₹500 - ₹1,000</Option>
            <Option value="1000-2500">₹1,000 - ₹2,500</Option>
            <Option value="2500+">₹2,500+</Option>
          </Select>
        </Col>
      </Row>

      <Drawer
        title={selectedAddOn ? 'Edit Addon' : 'Create New AddOn'}
        open={isOpen}
        onClose={() => {
          setSelectedAddOn(null);
          toggleModal();
        }}
        width={700}
        destroyOnClose
        maskClosable={false}
      >
        <AddOnForm
          initialValues={selectedAddOn}
          mode={selectedAddOn ? 'edit' : 'create'}
          selectedAddOn={selectedAddOn}
          onSubmit={() => {
            refetch();
            toggleModal();
            setSelectedAddOn(null);
          }}
        />
      </Drawer>

      <DataTable
        tableData={tableData}
        isScroll={false}
        columns={columns}
        loading={isLoading}
        isActive={false}
        rowKey="_id"
        pagination={data?.pagination}
        onPaginationChange={handlePaginationChange}
      />

      <ImportExcelFormModal
        uploadOpen={uploadOpen}
        setUploadOpen={setUploadOpen}
        handleExcelUpload={handleExcelUpload}
      />
    </div>
  );
};

export default AddOnContainer;

const ImportExcelFormModal = ({ uploadOpen, setUploadOpen, handleExcelUpload }) => {
  return (
    <Modal
      title="Import Add-Ons from Excel"
      open={uploadOpen}
      onCancel={() => setUploadOpen(false)}
      footer={null}
      destroyOnClose
      centered
      styles={{
        header: { padding: '0 0 16px 16px' },
        body: { padding: '16px' },
      }}
    >
      <Upload.Dragger
        name="file"
        multiple={false}
        accept=".xlsx,.xls"
        customRequest={handleExcelUpload}
        showUploadList={false}
      >
        <p className="ant-upload-drag-icon">
          <UploadOutlined />
        </p>
        <p className="ant-upload-text">Click or drag Excel file to upload</p>
        <p className="ant-upload-hint">Only .xls or .xlsx files are supported</p>
      </Upload.Dragger>
    </Modal>
  );
};
