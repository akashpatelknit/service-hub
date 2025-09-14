import { ENDPOINTS } from '@/apis/endpoints';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/table/DataTable';
import useUserContainer from '@/hooks/user/useUserContainer';
import { useDataFetch } from '@/hooks/useData';
import { useMutate } from '@/hooks/useMutate';
import {
  Button,
  Space,
  Statistic,
  Card,
  Row,
  Col,
  Tag,
  Dropdown,
  Menu,
  Input,
  Select,
  message,
  Modal,
  Form,
  Tooltip,
} from 'antd';
import {
  PlusOutlined,
  UserOutlined,
  TeamOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  CrownOutlined,
  DownloadOutlined,
  FilterOutlined,
  SearchOutlined,
  MailOutlined,
  BellOutlined,
  ExportOutlined,
  UserAddOutlined,
  ReloadOutlined,
  BarChartOutlined,
  StarOutlined,
  GiftOutlined,
  WalletOutlined,
  MobileOutlined,
} from '@ant-design/icons';

const { Search } = Input;
const { Option } = Select;

const UserContainer = () => {
  const { columns, selectedUser, setSelectedUser } = useUserContainer();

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
    verified: tableData.filter((u) => u.isVerified && u.isEmailVerified && u.isMobileVerified).length,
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

  // Filter options
  const roleFilters = [
    { text: 'Admin', value: 'admin' },
    { text: 'Manager', value: 'manager' },
    { text: 'Vendor', value: 'vendor' },
    { text: 'User', value: 'user' },
    { text: 'Premium', value: 'premium' },
  ];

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
    <div className="user-container">
      <PageHeader
        title="User Management"
        subtitle="Manage platform users, verifications, and user analytics"
        actions={
          <Space>
            <Dropdown overlay={bulkActionsMenu} trigger={['click']}>
              <Button icon={<FilterOutlined />} loading={bulkLoading}>
                Bulk Actions
              </Button>
            </Dropdown>
            <Button icon={<ReloadOutlined />} onClick={refetch} loading={loading}>
              Refresh
            </Button>
            <Button type="primary" icon={<UserAddOutlined />} onClick={() => navigate('/users/create')}>
              Add User
            </Button>
          </Space>
        }
      />

      {/* Statistics Overview */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title="Total Users"
              value={stats.total}
              prefix={<UserOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title="Verified Users"
              value={stats.verified}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
              suffix={`/ ${stats.total}`}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title="Premium Members"
              value={stats.premium}
              prefix={<CrownOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card size="small">
            <Statistic
              title="Recent Joins"
              value={stats.recentJoined}
              prefix={<StarOutlined style={{ color: '#722ed1' }} />}
              valueStyle={{ color: '#722ed1' }}
              suffix="(7 days)"
            />
          </Card>
        </Col>
      </Row>

      {/* Secondary Statistics */}
      {/* <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} md={12}>
          <Card
            title="Verification Status"
            size="small"
            extra={
              <Tooltip title="Click to view detailed verification analytics">
                <Button size="small" icon={<BarChartOutlined />} type="link" />
              </Tooltip>
            }
          >
            <Row gutter={[8, 8]}>
              <Col span={8}>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">{stats.verified}</div>
                  <div className="text-xs text-gray-500">Verified</div>
                </div>
              </Col>
              <Col span={8}>
                <div className="text-center">
                  <div className="text-lg font-bold text-orange-600">{stats.partiallyVerified}</div>
                  <div className="text-xs text-gray-500">Partial</div>
                </div>
              </Col>
              <Col span={8}>
                <div className="text-center">
                  <div className="text-lg font-bold text-red-600">{stats.unverified}</div>
                  <div className="text-xs text-gray-500">Unverified</div>
                </div>
              </Col>
            </Row>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card
            title="Referral Performance"
            size="small"
            extra={
              <Tooltip title="Total referral earnings across all users">
                <Tag color="green">₹{stats.totalReferralRewards}</Tag>
              </Tooltip>
            }
          >
            <Row gutter={[8, 8]}>
              <Col span={8}>
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">{stats.activeReferrers}</div>
                  <div className="text-xs text-gray-500">Active Referrers</div>
                </div>
              </Col>
              <Col span={8}>
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-600">{stats.totalReferrals}</div>
                  <div className="text-xs text-gray-500">Total Referrals</div>
                </div>
              </Col>
              <Col span={8}>
                <div className="text-center">
                  <div className="text-lg font-bold text-orange-600">{stats.averageReferrals}</div>
                  <div className="text-xs text-gray-500">Avg/User</div>
                </div>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row> */}

      {/* Role and Device Breakdown */}
      {/* <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} md={12}>
          <Card title="User Roles" size="small">
            <Space wrap>
              <Tag icon={<CrownOutlined />} color="red">
                Admin: {stats.roleBreakdown.admin}
              </Tag>
              <Tag icon={<TeamOutlined />} color="orange">
                Manager: {stats.roleBreakdown.manager}
              </Tag>
              <Tag icon={<StarOutlined />} color="blue">
                Vendor: {stats.roleBreakdown.vendor}
              </Tag>
              <Tag icon={<UserOutlined />} color="green">
                User: {stats.roleBreakdown.user}
              </Tag>
              <Tag icon={<CrownOutlined />} color="purple">
                Premium: {stats.roleBreakdown.premium}
              </Tag>
            </Space>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="Device Platforms" size="small">
            <Space wrap>
              <Tag icon={<MobileOutlined />} color="green">
                Android: {stats.deviceBreakdown.android}
              </Tag>
              <Tag icon={<MobileOutlined />} color="blue">
                iOS: {stats.deviceBreakdown.ios}
              </Tag>
              <Tag icon={<MobileOutlined />} color="default">
                Unknown: {stats.deviceBreakdown.unknown}
              </Tag>
            </Space>
          </Card>
        </Col>
      </Row> */}

      {/* Additional Quick Stats */}
      {/* <div className="mb-4">
        <Space wrap>
          <Tag icon={<WalletOutlined />} color="green">
            {stats.withWallet} Users with Wallet
          </Tag>
          <Tag icon={<GiftOutlined />} color="purple">
            {stats.activeReferrers} Active Referrers
          </Tag>
          <Tag icon={<CheckCircleOutlined />} color="blue">
            {Math.round((stats.verified / stats.total) * 100)}% Verification Rate
          </Tag>
          <Tag icon={<CrownOutlined />} color="gold">
            {Math.round((stats.premium / stats.total) * 100)}% Premium Users
          </Tag>
        </Space>
      </div> */}

      {/* Search and Filters */}
      <Row gutter={[16, 16]} className="mb-4">
        <Col xs={24} md={8}>
          <Search placeholder="Search by name, email, or phone" allowClear size="middle" prefix={<SearchOutlined />} />
        </Col>
        {/* <Col xs={24} md={4}>
          <Select placeholder="Filter by Role" allowClear style={{ width: '100%' }} size="middle">
            {roleFilters.map((role) => (
              <Option key={role.value} value={role.value}>
                {role.text}
              </Option>
            ))}
          </Select>
        </Col> */}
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
          <Select placeholder="Device Platform" allowClear style={{ width: '100%' }} size="middle">
            <Option value="android">Android</Option>
            <Option value="ios">iOS</Option>
            <Option value="unknown">Unknown</Option>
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
        rowSelection={{
          type: 'checkbox',
          onChange: (selectedRowKeys, selectedRows) => {
            console.log('Selected users:', selectedRowKeys, selectedRows);
          },
        }}
        summary={(data) => (
          <DataTable.Summary fixed>
            <DataTable.Summary.Row>
              <DataTable.Summary.Cell index={0} colSpan={2}>
                <Text strong>Summary ({data.length} users)</Text>
              </DataTable.Summary.Cell>
              <DataTable.Summary.Cell index={2}>
                <Text strong>
                  {data.filter((u) => u.isVerified && u.isEmailVerified && u.isMobileVerified).length} verified
                </Text>
              </DataTable.Summary.Cell>
              <DataTable.Summary.Cell index={3}>
                <Text strong>{data.filter((u) => u.membership).length} premium</Text>
              </DataTable.Summary.Cell>
              <DataTable.Summary.Cell index={4}>
                <Text strong>{data.reduce((sum, u) => sum + (u.referredUsers?.length || 0), 0)} referrals</Text>
              </DataTable.Summary.Cell>
              <DataTable.Summary.Cell index={5} colSpan={3}>
                <Text strong>₹{data.reduce((sum, u) => sum + (u.referralReward || 0), 0)} total rewards</Text>
              </DataTable.Summary.Cell>
            </DataTable.Summary.Row>
          </DataTable.Summary>
        )}
      />
    </div>
  );
};

export default UserContainer;
