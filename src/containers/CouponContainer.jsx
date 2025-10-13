import { ENDPOINTS } from '@/apis/endpoints';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/table/DataTable';
import { useDataFetch } from '@/hooks/useData';
import { useMutate } from '@/hooks/useMutate';
import { Button, Drawer, Space, Tag, Tooltip, message } from 'antd';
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
import CouponsStats from '@/components/stats/CouponsStats';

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
        updateCoupon({
          endpoint: `/coupon/update/${selectedCoupon._id}`,
          data: formData,
        });
      } else {
        // Create new coupon
        createCoupon({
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
    <div className="space-y-4">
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

      <CouponsStats stats={stats} />

      <div className="">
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
