import { ENDPOINTS } from '@/apis/endpoints';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/table/DataTable';
import { useDataFetch } from '@/hooks/useData';
import { Button, Space, Statistic, Card, Row, Col, Input, Select, message, Drawer } from 'antd';
import {
  PlusOutlined,
  AppstoreAddOutlined,
  BarChartOutlined,
  CheckCircleOutlined,
  SearchOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import useAddOnContainer from '@/hooks/addOns/useAddOnContainer';
import AddOnForm from '@/components/forms/AddOnForm';

const { Search } = Input;
const { Option } = Select;

const AddOnContainer = () => {
  const { data, loading, refetch } = useDataFetch(ENDPOINTS.ADDON.INDEX, {
    invalidateKey: 'addons',
  });
  const { columns, selectedAddOn, setSelectedAddOn, toggleModal, isOpen } = useAddOnContainer(refetch);

  const tableData = data || [];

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

  return (
    <div className="addon-container">
      <PageHeader
        title="Add-On Management"
        subtitle="Manage service add-ons, pricing, and availability"
        actions={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={refetch} loading={loading}>
              Refresh
            </Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={toggleModal}>
              Add New Add-On
            </Button>
          </Space>
        }
      />

      {/* Primary Statistics */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title="Total Add-Ons"
              value={stats.total}
              prefix={<AppstoreAddOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title="Active Add-Ons"
              value={stats.active}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
              suffix={`/ ${stats.total}`}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title="Average Price"
              value={stats.averagePrice}
              prefix="₹"
              precision={0}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title="Completeness Score"
              value={stats.completenessStats.average}
              suffix="%"
              prefix={<BarChartOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Search and Filters */}
      <Row gutter={[16, 16]} className="mb-4">
        <Col xs={24} md={6}>
          <Search
            placeholder="Search add-ons by name or description"
            allowClear
            size="middle"
            prefix={<SearchOutlined />}
          />
        </Col>
        <Col xs={24} md={4}>
          <Select placeholder="Filter by Status" allowClear style={{ width: '100%' }} size="middle">
            <Option value="active">Active</Option>
            <Option value="inactive">Inactive</Option>
            <Option value="deleted">Deleted</Option>
          </Select>
        </Col>
        <Col xs={24} md={4}>
          <Select placeholder="Price Range" allowClear style={{ width: '100%' }} size="middle">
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
        columns={columns}
        loading={loading}
        scroll={{ x: 1600 }}
        rowKey="_id"
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} add-ons`,
          pageSizeOptions: ['10', '20', '50', '100'],
          defaultPageSize: 20,
        }}
      />
    </div>
  );
};

export default AddOnContainer;
