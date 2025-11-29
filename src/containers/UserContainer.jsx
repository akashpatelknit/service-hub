import { ENDPOINTS } from '@/apis/endpoints';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/table/DataTable';
import useUserContainer from '@/hooks/user/useUserContainer';
import { useDataFetch } from '@/hooks/useData';
import { useMutate } from '@/hooks/useMutate';
import { Button, Space, Row, Col, Dropdown, Menu, Input, Select, message, Modal } from 'antd';
import {
  CheckCircleOutlined,
  FilterOutlined,
  SearchOutlined,
  BellOutlined,
  ExportOutlined,
  UserAddOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import UserStats from '@/components/stats/UserStats';
import UserStatsDashboard from '../components/stats/dashboard/UserStatsDashboard';

const { Search } = Input;
const { Option } = Select;

const UserContainer = () => {
  const { columns } = useUserContainer();

  const { data, loading, refetch } = useDataFetch(ENDPOINTS.USER.INDEX, {
    invalidateKey: 'users',
  });

  const { mutate: bulkAction, loading: bulkLoading } = useMutate('POST', {
    invalidateKeys: ['users'],
    onSuccess: (data, variables) => {
      message.success(`${variables.action} completed successfully!`);
    },
    onError: (error) => {
      message.error(error.message || 'Bulk action failed');
    },
  });

  const tableData = data?.users || [];

  // Calculate comprehensive statistics
  const stats = {
    total: tableData.length,
    verified: tableData.filter((u) => u.isEmailVerified && u.isMobileVerified).length,
    partiallyVerified: tableData.filter(
      (u) =>
        (u.isVerified || u.isEmailVerified || u.isMobileVerified) &&
        !(u.isVerified && u.isEmailVerified && u.isMobileVerified)
    ).length,
    unverified: tableData.filter((u) => !u.isVerified && !u.isEmailVerified && !u.isMobileVerified).length,
    premium: tableData.filter((u) => u.membership).length,
    withWallet: tableData.filter((u) => u.wallet).length,
    activeReferrers: tableData.filter((u) => u.referredUsers?.length > 0).length,
    recentJoined: tableData.filter((u) => {
      const daysSinceJoined = new Date() - new Date(u.createdAt);
      return daysSinceJoined <= 7 * 24 * 60 * 60 * 1000; // 7 days
    }).length,
    totalReferrals: tableData.reduce((sum, u) => sum + (u.referredUsers?.length || 0), 0),
    totalReferralRewards: tableData.reduce((sum, u) => sum + (u.referralReward || 0), 0),
    averageReferrals:
      tableData.length > 0
        ? Math.round((tableData.reduce((sum, u) => sum + (u.referredUsers?.length || 0), 0) / tableData.length) * 100) /
          100
        : 0,
    deviceBreakdown: {
      android: tableData.filter((u) => u.fcmToken?.platform === 'android').length,
      ios: tableData.filter((u) => u.fcmToken?.platform === 'ios').length,
      unknown: tableData.filter((u) => !u.fcmToken?.platform).length,
    },
    roleBreakdown: {
      admin: tableData.filter((u) => u.role === 'admin').length,
      manager: tableData.filter((u) => u.role === 'manager').length,
      vendor: tableData.filter((u) => u.role === 'vendor').length,
      user: tableData.filter((u) => u.role === 'user').length,
      premium: tableData.filter((u) => u.role === 'premium').length,
    },
  };

  // Bulk actions
  const handleBulkVerification = () => {
    Modal.confirm({
      title: 'Bulk Verify Users',
      content: 'Are you sure you want to verify all unverified users?',
      onOk: () => {
        bulkAction({
          endpoint: '/users/bulk-verify',
          action: 'verification',
        });
      },
    });
  };

  const handleBulkNotification = () => {
    Modal.confirm({
      title: 'Send Bulk Notification',
      content: 'This will send a notification to all active users. Continue?',
      onOk: () => {
        bulkAction({
          endpoint: '/notifications/bulk-send',
          action: 'notification',
        });
      },
    });
  };

  const handleExportUsers = () => {
    bulkAction({
      endpoint: '/users/export',
      action: 'export',
    });
  };

  const verificationFilters = [
    { text: 'Fully Verified', value: 'verified' },
    { text: 'Partially Verified', value: 'partial' },
    { text: 'Unverified', value: 'unverified' },
  ];

  const bulkActionsMenu = (
    <Menu>
      <Menu.Item key="verify" icon={<CheckCircleOutlined />} onClick={handleBulkVerification}>
        Bulk Verify Users
      </Menu.Item>
      <Menu.Item key="notify" icon={<BellOutlined />} onClick={handleBulkNotification}>
        Send Notification
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="export" icon={<ExportOutlined />} onClick={handleExportUsers}>
        Export All Users
      </Menu.Item>
    </Menu>
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="User Management"
        subtitle="Manage platform users, verifications, and user analytics"
        actions={
          <Space>
            {/* <Dropdown overlay={bulkActionsMenu} trigger={['click']}>
              <Button icon={<FilterOutlined />} loading={bulkLoading}>
                Bulk Actions
              </Button>
            </Dropdown> */}
            <Button icon={<ReloadOutlined />} onClick={refetch} loading={loading}>
              Refresh
            </Button>
            {/* <Button type="primary" icon={<UserAddOutlined />} onClick={() => navigate('/users/create')}>
              Add User
            </Button> */}
          </Space>
        }
      />
      {/* <UserStatsDashboard /> */}

      <UserStats stats={stats} />

      {/* Search and Filters */}
      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
          <Search placeholder="Search by name, email, or phone" allowClear size="middle" prefix={<SearchOutlined />} />
        </Col>
        <Col xs={24} md={4}>
          <Select placeholder="Verification Status" allowClear style={{ width: '100%' }} size="middle">
            {verificationFilters.map((filter) => (
              <Option key={filter.value} value={filter.value}>
                {filter.text}
              </Option>
            ))}
          </Select>
        </Col>
        <Col xs={24} md={4}>
          <Select placeholder="Membership Type" allowClear style={{ width: '100%' }} size="middle">
            <Option value="premium">Premium</Option>
            <Option value="basic">Basic</Option>
            <Option value="wallet">Has Wallet</Option>
          </Select>
        </Col>
      </Row>

      {/* Data Table */}
      <DataTable
        tableData={tableData}
        columns={columns}
        loading={loading}
        scroll={{ x: 1800 }}
        rowKey="_id"
        pagination={{
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} users`,
          pageSizeOptions: ['10', '20', '50', '100'],
          defaultPageSize: 20,
        }}
      />
    </div>
  );
};

export default UserContainer;
