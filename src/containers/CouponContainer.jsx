import { ENDPOINTS } from '@/apis/endpoints';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/table/DataTable';
import { useDataFetch } from '@/hooks/useData';
import { useMutate } from '@/hooks/useMutate';
import { Button, Drawer, Space, Statistic, Card, Row, Col, Tag, Tooltip, message } from 'antd';
import {
  PlusOutlined,
  GiftOutlined,
  BarChartOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons';
import CouponsForm from '@/components/forms/CouponsForm';
import useCouponContainer from '@/hooks/coupons/useCouponContainer';

const CouponContainer = () => {
  const { columns, selectedCoupon, setSelectedCoupon, toggleModal, isOpen } = useCouponContainer();

  const { data, loading } = useDataFetch(ENDPOINTS.COUPON.INDEX, {
    invalidateKey: 'coupons',
  });

  const { mutate: createCoupon, loading: createLoading } = useMutate('POST', {
    invalidateKeys: ['coupons'],
    onSuccess: () => {
      message.success('Coupon created successfully!');
      toggleModal();
      setSelectedCoupon(null);
    },
    onError: (error) => {
      message.error(error.message || 'Failed to create coupon');
    },
  });

  const { mutate: updateCoupon, loading: updateLoading } = useMutate('PUT', {
    invalidateKeys: ['coupons'],
    onSuccess: () => {
      message.success('Coupon updated successfully!');
      toggleModal();
      setSelectedCoupon(null);
    },
    onError: (error) => {
      message.error(error.message || 'Failed to update coupon');
    },
  });

  const tableData = data || [];

  console.log('data coupons', tableData);

  // Calculate statistics
  const stats = {
    total: tableData.length,
    active: tableData.filter((c) => {
      const now = new Date();
      return new Date(c.expiryDate) > now && c.usedCount < c.usageLimit;
    }).length,
    expired: tableData.filter((c) => new Date(c.expiryDate) <= new Date()).length,
    usedUp: tableData.filter((c) => c.usedCount >= c.usageLimit).length,
    totalUsage: tableData.reduce((sum, c) => sum + c.usedCount, 0),
    averageUsageRate:
      tableData.length > 0
        ? Math.round(
            tableData.reduce((sum, c) => {
              const rate = c.usageLimit > 0 ? (c.usedCount / c.usageLimit) * 100 : 0;
              return sum + rate;
            }, 0) / tableData.length
          )
        : 0,
  };

  const handleSubmit = async (formData) => {
    try {
      if (selectedCoupon) {
        // Update existing coupon
        await updateCoupon({
          endpoint: `/coupon/update/${selectedCoupon._id}`,
          data: formData,
        });
      } else {
        // Create new coupon
        await createCoupon({
          endpoint: '/coupon/create',
          data: formData,
        });
      }
    } catch (error) {
      console.error('Submit error:', error);
    }
  };

  const handleCloseDrawer = () => {
    setSelectedCoupon(null);
    toggleModal();
  };

  return (
    <div className="coupon-container">
      <PageHeader
        title="Coupon Management"
        subtitle="Create and manage discount coupons for your platform"
        actions={
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={toggleModal}>
              Add Coupon
            </Button>
          </Space>
        }
      />

      {/* Statistics Cards */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title="Total Coupons"
              value={stats.total}
              prefix={<GiftOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title="Active Coupons"
              value={stats.active}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title="Expired Coupons"
              value={stats.expired}
              prefix={<ClockCircleOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title="Average Usage Rate"
              value={stats.averageUsageRate}
              suffix="%"
              prefix={<BarChartOutlined style={{ color: '#722ed1' }} />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Quick Stats Tags */}
      <div className="mb-4">
        <Space wrap>
          <Tag icon={<GiftOutlined />} color="blue">
            {stats.total} Total Coupons
          </Tag>
          <Tag icon={<CheckCircleOutlined />} color="green">
            {stats.active} Active
          </Tag>
          <Tag icon={<ExclamationCircleOutlined />} color="orange">
            {stats.expired} Expired
          </Tag>
          <Tag icon={<ClockCircleOutlined />} color="red">
            {stats.usedUp} Used Up
          </Tag>
          <Tag icon={<BarChartOutlined />} color="purple">
            {stats.totalUsage} Total Uses
          </Tag>
        </Space>
      </div>

      {/* Data Table */}
      <DataTable
        tableData={tableData}
        columns={columns}
        loading={loading}
        scroll={{ x: 1500 }}
        rowKey="_id"
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} coupons`,
          pageSizeOptions: ['10', '20', '50', '100'],
          defaultPageSize: 20,
        }}
        summary={(data) => (
          <DataTable.Summary fixed>
            <DataTable.Summary.Row>
              <DataTable.Summary.Cell index={0} colSpan={3}>
                <Text strong>Summary</Text>
              </DataTable.Summary.Cell>
              <DataTable.Summary.Cell index={3}>
                <Text strong>{data.length} coupons</Text>
              </DataTable.Summary.Cell>
              <DataTable.Summary.Cell index={4}>
                <Text strong>{data.reduce((sum, item) => sum + item.usedCount, 0)} total uses</Text>
              </DataTable.Summary.Cell>
              <DataTable.Summary.Cell index={5} colSpan={4}>
                <Text strong>
                  Avg.{' '}
                  {data.length > 0
                    ? Math.round(
                        data.reduce((sum, item) => {
                          const rate = item.usageLimit > 0 ? (item.usedCount / item.usageLimit) * 100 : 0;
                          return sum + rate;
                        }, 0) / data.length
                      )
                    : 0}
                  % usage rate
                </Text>
              </DataTable.Summary.Cell>
            </DataTable.Summary.Row>
          </DataTable.Summary>
        )}
      />

      {/* Create/Edit Drawer */}
      <Drawer
        title={
          <Space>
            <GiftOutlined />
            {selectedCoupon ? 'Edit Coupon' : 'Create New Coupon'}
            {selectedCoupon && <Tag color="blue">{selectedCoupon.code}</Tag>}
          </Space>
        }
        open={isOpen}
        onClose={handleCloseDrawer}
        width={700}
        destroyOnClose
        extra={
          selectedCoupon && (
            <Space>
              <Tooltip title="Coupon Status">
                {(() => {
                  const now = new Date();
                  const isExpired = new Date(selectedCoupon.expiryDate) <= now;
                  const isUsedUp = selectedCoupon.usedCount >= selectedCoupon.usageLimit;

                  if (isExpired) {
                    return <Tag color="red">EXPIRED</Tag>;
                  }
                  if (isUsedUp) {
                    return <Tag color="default">USED UP</Tag>;
                  }
                  if (selectedCoupon.usedCount > 0) {
                    return <Tag color="processing">ACTIVE</Tag>;
                  }
                  return <Tag color="success">UNUSED</Tag>;
                })()}
              </Tooltip>
            </Space>
          )
        }
      >
        <CouponsForm
          mode={selectedCoupon ? 'edit' : 'create'}
          initialValues={selectedCoupon}
          onSubmit={handleSubmit}
          loading={createLoading || updateLoading}
          onCancel={handleCloseDrawer}
        />
      </Drawer>
    </div>
  );
};

export default CouponContainer;
