import React, { useState, useMemo } from 'react';
import {
  Button,
  Card,
  Input,
  Select,
  Table,
  Tag,
  Tooltip,
  Avatar,
  Dropdown,
  Typography,
  Space,
  Switch,
  Badge,
  Progress,
  Statistic,
  Row,
  Col,
} from 'antd';
import {
  SearchOutlined,
  EyeOutlined,
  EditOutlined,
  MoreOutlined,
  WalletOutlined,
  UserOutlined,
  ShopOutlined,
  CrownOutlined,
  DollarOutlined,
  StopOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  CloseCircleOutlined,
  ReloadOutlined,
  ExportOutlined,
  FilterOutlined,
  LockOutlined,
  UnlockOutlined,
} from '@ant-design/icons';
import { Navigate, useNavigate } from 'react-router-dom';

const { Text } = Typography;
const { Option } = Select;

const WalletTable = ({ tableData = [], loading = false, walletType = 'all', title = 'Wallet Management' }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currencyFilter, setCurrencyFilter] = useState('all');
  const [userTypeFilter, setUserTypeFilter] = useState('all');

  // Mock data for demonstration
  const mockData = [
    {
      _id: '1',
      userId: {
        _id: 'user1',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        phoneNumber: '+1234567890',
      },
      userType: 'User',
      balance: 1500.5,
      frozenBalance: 100.0,
      currency: 'INR',
      status: 'active',
      settings: { dailyLimit: 10000, monthlyLimit: 100000 },
      spending: {
        daily: { amount: 500, date: '2025-08-10' },
        monthly: { amount: 5000, month: 7, year: 2025 },
      },
      recentTransactions: ['tx1', 'tx2', 'tx3'],
      createdAt: '2025-01-15T10:00:00Z',
      updatedAt: '2025-08-10T15:30:00Z',
    },
    {
      _id: '2',
      userId: {
        _id: 'vendor1',
        firstName: 'Alice',
        lastName: 'Smith',
        email: 'alice@vendor.com',
        phoneNumber: '+1234567891',
      },
      userType: 'Vendor',
      balance: 25000.75,
      frozenBalance: 2000.0,
      currency: 'INR',
      status: 'active',
      settings: { dailyLimit: 100000, monthlyLimit: 1000000 },
      spending: {
        daily: { amount: 15000, date: '2025-08-10' },
        monthly: { amount: 150000, month: 7, year: 2025 },
      },
      recentTransactions: ['tx4', 'tx5'],
      createdAt: '2025-01-10T08:00:00Z',
      updatedAt: '2025-08-10T12:15:00Z',
    },
    {
      _id: '3',
      userId: {
        _id: 'admin1',
        firstName: 'Super',
        lastName: 'Admin',
        email: 'admin@platform.com',
        phoneNumber: '+1234567892',
      },
      userType: 'Admin',
      balance: 100000.0,
      frozenBalance: 0,
      currency: 'INR',
      status: 'active',
      settings: { dailyLimit: 1000000, monthlyLimit: 10000000 },
      spending: {
        daily: { amount: 0, date: '2025-08-10' },
        monthly: { amount: 0, month: 7, year: 2025 },
      },
      recentTransactions: [],
      createdAt: '2025-01-01T00:00:00Z',
      updatedAt: '2025-08-10T10:00:00Z',
    },
  ];

  const data = tableData.length > 0 ? tableData : mockData;

  // Status configurations
  const statusConfig = {
    active: { color: 'green', label: 'Active', icon: <CheckCircleOutlined /> },
    suspended: { color: 'orange', label: 'Suspended', icon: <ExclamationCircleOutlined /> },
    frozen: { color: 'red', label: 'Frozen', icon: <StopOutlined /> },
  };

  // User type configurations
  const userTypeConfig = {
    User: { color: 'blue', icon: <UserOutlined />, label: 'Customer' },
    Vendor: { color: 'purple', icon: <ShopOutlined />, label: 'Vendor' },
    Admin: { color: 'gold', icon: <CrownOutlined />, label: 'Admin' },
  };

  const columns = [
    {
      title: 'User Details',
      key: 'userDetails',
      width: 250,
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <Avatar
            size={40}
            icon={userTypeConfig[record.userType]?.icon}
            style={{ backgroundColor: userTypeConfig[record.userType]?.color }}
          />
          <div>
            <div className="font-semibold text-gray-900">
              {record.userId?.firstName} {record.userId?.lastName}
            </div>
            <div className="text-xs text-gray-500">{record.userId?.email}</div>
            <div className="flex items-center gap-2 mt-1">
              <Tag color={userTypeConfig[record.userType]?.color} size="small">
                {userTypeConfig[record.userType]?.label}
              </Tag>
            </div>
          </div>
        </div>
      ),
      sorter: (a, b) => (a.userId?.firstName || '').localeCompare(b.userId?.firstName || ''),
    },
    {
      title: 'Balance Overview',
      key: 'balance',
      width: 200,
      render: (_, record) => {
        const availableBalance = record.balance - record.frozenBalance;
        const utilizationPercentage =
          record.frozenBalance > 0 ? ((record.frozenBalance / record.balance) * 100).toFixed(1) : 0;

        return (
          <div className="space-y-2">
            <div>
              <Text strong className="text-green-600 text-lg">
                ₹{record.balance?.toLocaleString()}
              </Text>
              <div className="text-xs text-gray-500">Total Balance</div>
            </div>
            {record.frozenBalance > 0 && (
              <div>
                <Text className="text-orange-600 text-sm">₹{record.frozenBalance?.toLocaleString()} frozen</Text>
                <Progress percent={utilizationPercentage} size="small" status="exception" showInfo={false} />
              </div>
            )}
            <div className="text-xs text-blue-600">Available: ₹{availableBalance?.toLocaleString()}</div>
          </div>
        );
      },
      sorter: (a, b) => (a.balance || 0) - (b.balance || 0),
    },
    {
      title: 'Limits & Usage',
      key: 'limits',
      width: 180,
      render: (_, record) => {
        const dailyUsage = record.spending?.daily?.amount || 0;
        const monthlyUsage = record.spending?.monthly?.amount || 0;
        const dailyLimit = record.settings?.dailyLimit || 0;
        const monthlyLimit = record.settings?.monthlyLimit || 0;

        const dailyPercentage = dailyLimit > 0 ? ((dailyUsage / dailyLimit) * 100).toFixed(1) : 0;
        const monthlyPercentage = monthlyLimit > 0 ? ((monthlyUsage / monthlyLimit) * 100).toFixed(1) : 0;

        return (
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-xs">
                <span>Daily</span>
                <span>{dailyPercentage}%</span>
              </div>
              <Progress
                percent={dailyPercentage}
                size="small"
                status={dailyPercentage > 80 ? 'exception' : 'normal'}
                showInfo={false}
              />
              <div className="text-xs text-gray-500">
                ₹{dailyUsage?.toLocaleString()} / ₹{dailyLimit?.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs">
                <span>Monthly</span>
                <span>{monthlyPercentage}%</span>
              </div>
              <Progress
                percent={monthlyPercentage}
                size="small"
                status={monthlyPercentage > 80 ? 'exception' : 'normal'}
                showInfo={false}
              />
            </div>
          </div>
        );
      },
    },
    {
      title: 'Currency',
      key: 'currency',
      width: 80,
      render: (_, record) => <Tag color="blue">{record.currency}</Tag>,
      filters: [
        { text: 'INR', value: 'INR' },
        { text: 'USD', value: 'USD' },
        { text: 'EUR', value: 'EUR' },
      ],
      onFilter: (value, record) => record.currency === value,
    },
    {
      title: 'Status',
      key: 'status',
      width: 120,
      render: (_, record) => {
        const config = statusConfig[record.status] || statusConfig.active;
        return (
          <div className="space-y-1">
            <Tag color={config.color} icon={config.icon}>
              {config.label}
            </Tag>
            {record.recentTransactions?.length > 0 && (
              <div className="text-xs text-gray-500">{record.recentTransactions.length} recent txns</div>
            )}
          </div>
        );
      },
      filters: Object.keys(statusConfig).map((key) => ({
        text: statusConfig[key].label,
        value: key,
      })),
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Activity',
      key: 'activity',
      width: 120,
      render: (_, record) => (
        <div className="text-center">
          <div className="text-sm text-gray-600">Last Activity</div>
          <div className="text-xs text-gray-500">{new Date(record.updatedAt).toLocaleDateString()}</div>
          <div className="text-xs text-gray-400">{new Date(record.updatedAt).toLocaleTimeString()}</div>
        </div>
      ),
      sorter: (a, b) => new Date(a.updatedAt) - new Date(b.updatedAt),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="View Details">
            <Button
              size="small"
              type="text"
              icon={<EyeOutlined />}
              onClick={() => navigate(`/wallets/${record?._id}`)}
            />
          </Tooltip>
          <Tooltip title={record.status === 'frozen' ? 'Unfreeze Wallet' : 'Freeze Wallet'}>
            <Button
              size="small"
              type="text"
              icon={record.status === 'frozen' ? <UnlockOutlined /> : <LockOutlined />}
              onClick={() => console.log('Toggle freeze:', record._id)}
            />
          </Tooltip>
          <Dropdown
            menu={{
              items: [
                {
                  key: 'edit',
                  label: 'Edit Limits',
                  icon: <EditOutlined />,
                  onClick: () => console.log('Edit limits:', record._id),
                },
                {
                  key: 'transactions',
                  label: 'View Transactions',
                  icon: <WalletOutlined />,
                  onClick: () => console.log('View transactions:', record._id),
                },
                {
                  key: 'suspend',
                  label: record.status === 'suspended' ? 'Activate' : 'Suspend',
                  icon: record.status === 'suspended' ? <CheckCircleOutlined /> : <StopOutlined />,
                  onClick: () => console.log('Toggle suspension:', record._id),
                },
              ],
            }}
            trigger={['click']}
            placement="bottomRight"
          >
            <Button size="small" type="text" icon={<MoreOutlined />} />
          </Dropdown>
        </Space>
      ),
    },
  ];

  // Filter data based on walletType and other filters
  const filteredData = useMemo(() => {
    let filtered = data;

    // Filter by wallet type
    if (walletType !== 'all') {
      if (walletType === 'frozen') {
        filtered = filtered.filter((item) => item.status === 'frozen');
      } else {
        filtered = filtered.filter((item) => item.userType === walletType);
      }
    }

    // Search filter
    if (search) {
      const searchTerm = search.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.userId?.firstName?.toLowerCase().includes(searchTerm) ||
          item.userId?.lastName?.toLowerCase().includes(searchTerm) ||
          item.userId?.email?.toLowerCase().includes(searchTerm) ||
          item.userId?.phoneNumber?.includes(searchTerm)
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((item) => item.status === statusFilter);
    }

    // Currency filter
    if (currencyFilter !== 'all') {
      filtered = filtered.filter((item) => item.currency === currencyFilter);
    }

    // User type filter
    if (userTypeFilter !== 'all') {
      filtered = filtered.filter((item) => item.userType === userTypeFilter);
    }

    return filtered;
  }, [data, walletType, search, statusFilter, currencyFilter, userTypeFilter]);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = filteredData.length;
    const totalBalance = filteredData.reduce((sum, item) => sum + (item.balance || 0), 0);
    const totalFrozen = filteredData.reduce((sum, item) => sum + (item.frozenBalance || 0), 0);
    const activeWallets = filteredData.filter((item) => item.status === 'active').length;

    return { total, totalBalance, totalFrozen, activeWallets };
  }, [filteredData]);

  const clearFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setCurrencyFilter('all');
    setUserTypeFilter('all');
  };

  const hasActiveFilters = search || statusFilter !== 'all' || currencyFilter !== 'all' || userTypeFilter !== 'all';

  return (
    <Card
      title={
        <div className="flex items-center justify-between">
          <Text strong className="text-lg text-gray-800">
            {title}
          </Text>
          <Space>
            <Button icon={<ReloadOutlined />}>Refresh</Button>
            <Button icon={<ExportOutlined />}>Export</Button>
          </Space>
        </div>
      }
      className="shadow-sm"
      styles={{ body: { padding: 0 } }}
    >
      {/* Filters */}
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="lg:col-span-2">
            <Input
              placeholder="Search wallets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              prefix={<SearchOutlined className="text-gray-400" />}
              allowClear
            />
          </div>
          <Select placeholder="Status" value={statusFilter} onChange={setStatusFilter} className="w-full">
            <Option value="all">All Status</Option>
            <Option value="active">Active</Option>
            <Option value="suspended">Suspended</Option>
            <Option value="frozen">Frozen</Option>
          </Select>
          <Select placeholder="Currency" value={currencyFilter} onChange={setCurrencyFilter} className="w-full">
            <Option value="all">All Currencies</Option>
            <Option value="INR">INR</Option>
            <Option value="USD">USD</Option>
            <Option value="EUR">EUR</Option>
          </Select>
          <Select placeholder="User Type" value={userTypeFilter} onChange={setUserTypeFilter} className="w-full">
            <Option value="all">All Types</Option>
            <Option value="User">Customers</Option>
            <Option value="Vendor">Vendors</Option>
            <Option value="Admin">Admins</Option>
          </Select>
        </div>

        {hasActiveFilters && (
          <div className="mt-3 flex justify-between items-center">
            <Text type="secondary" className="text-sm">
              Showing {filteredData.length} of {data.length} wallets
            </Text>
            <Button size="small" onClick={clearFilters} type="link">
              Clear all filters
            </Button>
          </div>
        )}
      </div>

      {/* Table */}
      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey="_id"
        loading={loading}
        scroll={{ x: 1200 }}
        pagination={{
          total: filteredData.length,
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} wallets`,
          style: { marginRight: 16, marginBottom: 16, marginTop: 16 },
        }}
        size="middle"
      />
    </Card>
  );
};

export default WalletTable;
