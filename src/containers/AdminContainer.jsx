import { ENDPOINTS } from '@/apis/endpoints';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/table/DataTable';
import { useDataFetch } from '@/hooks/useData';
import { Button, Space, Drawer, Input, Select, Row, Col, Tag } from 'antd';
import { PlusOutlined, ReloadOutlined, SearchOutlined, UserAddOutlined, TeamOutlined } from '@ant-design/icons';
import useAdminContainer from '@/hooks/useAdminContainer';
import AdminForm from '@/components/forms/AdminForm';
import AdminStats from '@/components/stats/AdminStats';
import { Helmet } from 'react-helmet-async';

const { Search } = Input;
const { Option } = Select;

const AdminContainer = () => {
  const { data, loading, refetch } = useDataFetch(ENDPOINTS.ADMIN.INDEX, {
    invalidateKey: 'admins',
  });

  const { columns, selectedAdmin, setSelectedAdmin, toggleModal, isOpen } = useAdminContainer(refetch);

  const tableData = data || [];

  // Calculate stats
  const stats = {
    total: tableData.length,
    fullAdmins: tableData.filter((a) => a.role === 'admin').length,
    subAdmins: tableData.filter((a) => a.role === 'sub_admin').length,
    blocked: tableData.filter((a) => a.isBlocked).length,
    active: tableData.filter((a) => !a.isBlocked).length,
    withAllLocationAccess: tableData.filter((a) => a.hasAllLocationAccess).length,
    locationBased: tableData.filter((a) => !a.hasAllLocationAccess && a.assignedLocations?.length > 0).length,

    // Permission breakdown
    permissionStats: {
      fullAccess: tableData.filter((a) => a.role === 'admin').length,
      products: tableData.filter((a) => a.permissions?.products?.length > 0).length,
      vendors: tableData.filter((a) => a.permissions?.vendors?.length > 0).length,
      bookings: tableData.filter((a) => a.permissions?.bookings?.length > 0).length,
      kyc: tableData.filter((a) => a.permissions?.kyc?.length > 0).length,
    },

    // Location stats
    locationStats: (() => {
      const locations = {};
      tableData.forEach((admin) => {
        if (admin.assignedLocations) {
          admin.assignedLocations.forEach((loc) => {
            locations[loc] = (locations[loc] || 0) + 1;
          });
        }
      });
      return locations;
    })(),
  };

  return (
    <div className="admin-container space-y-4">
      <Helmet>
        <title>Admin Management | ServiceHub</title>
        <meta name="description" content={`Manage admin users, permissions, and location access`} />
      </Helmet>
      <PageHeader
        title="Admin Management"
        subtitle="Manage admin users, permissions, and location access"
        actions={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={refetch} loading={loading}>
              Refresh
            </Button>
            <Button type="primary" icon={<UserAddOutlined />} onClick={toggleModal}>
              Add Sub-Admin
            </Button>
          </Space>
        }
      />

      <AdminStats stats={stats} />

      {/* Search and Filters */}
      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
          <Search
            placeholder="Search by name, username or email"
            allowClear
            size="middle"
            prefix={<SearchOutlined />}
          />
        </Col>
        <Col xs={24} md={4}>
          <Select placeholder="Filter by Role" allowClear style={{ width: '100%' }} size="middle">
            <Option value="admin">Full Admin</Option>
            <Option value="sub_admin">Sub Admin</Option>
          </Select>
        </Col>
        <Col xs={24} md={4}>
          <Select placeholder="Filter by Status" allowClear style={{ width: '100%' }} size="middle">
            <Option value="active">Active</Option>
            <Option value="blocked">Blocked</Option>
          </Select>
        </Col>
        <Col xs={24} md={4}>
          <Select placeholder="Location Access" allowClear style={{ width: '100%' }} size="middle">
            <Option value="all">All Locations</Option>
            <Option value="specific">Specific Locations</Option>
          </Select>
        </Col>
      </Row>

      <Drawer
        title={selectedAdmin ? 'Edit Admin' : 'Create New Sub-Admin'}
        open={isOpen}
        onClose={() => {
          setSelectedAdmin(null);
          toggleModal();
        }}
        width={720}
        destroyOnClose
        maskClosable={false}
      >
        <AdminForm
          initialValues={selectedAdmin}
          mode={selectedAdmin ? 'edit' : 'create'}
          selectedAdmin={selectedAdmin}
          onSubmit={() => {
            refetch();
            toggleModal();
            setSelectedAdmin(null);
          }}
        />
      </Drawer>

      <DataTable
        tableData={tableData}
        columns={columns}
        loading={loading}
        scroll={{ x: 1800 }}
        rowKey="_id"
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} admins`,
          pageSizeOptions: ['10', '20', '50', '100'],
          defaultPageSize: 20,
        }}
      />
    </div>
  );
};

export default AdminContainer;
