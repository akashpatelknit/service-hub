import React, { useState, useMemo } from 'react';
import { Button, Input, Select, Table, Tag, Tooltip, Avatar, Dropdown, Typography, Space, Progress } from 'antd';
import {
  SearchOutlined,
  EyeOutlined,
  EditOutlined,
  MoreOutlined,
  WalletOutlined,
  UserOutlined,
  ShopOutlined,
  CrownOutlined,
  StopOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  ReloadOutlined,
  DownloadOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import PageHeader from '@/components/common/PageHeader';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';
import DataTable from '@/components/table/DataTable';
import WalletStats from '@/components/stats/WalletStats';
import HelmetSeo from '@/components/HelmetSeo';

const { Text } = Typography;
const { Option } = Select;

const WalletTable = ({ loading = false, walletType = 'all', title = 'Wallet Management' }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currencyFilter, setCurrencyFilter] = useState('all');
  const [userTypeFilter, setUserTypeFilter] = useState('all');
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const { data, isLoading, refetch } = useDataFetch(ENDPOINTS.WALLETS.ALL_WALLETS, {
    params: { userType: walletType, ...filters },
  });

  const walletData = data?.wallets || [];

  const handlePaginationChange = ({ page, limit }) => {
    setFilters((prev) => ({
      ...prev,
      page,
      limit,
    }));
  };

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
      width: 200,
      fixed: 'left',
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
        return (
          <div className="space-y-2">
            <div>
              <Text strong className="text-green-600 text-lg">
                ₹{record.balance?.toLocaleString()}
              </Text>
              <div className="text-xs text-gray-500">Total Balance</div>
            </div>
            {record.pendingBalance > 0 && (
              <div>
                <Text className="text-orange-600 text-sm">₹ {record.pendingBalance?.toLocaleString()} pending</Text>
                {/* <Progress percent={utilizationPercentage} size="small" status="exception" showInfo={false} /> */}
              </div>
            )}
            {/* <div className="text-xs text-blue-600">Available: ₹{availableBalance?.toLocaleString()}</div> */}
          </div>
        );
      },
      sorter: (a, b) => (a.balance || 0) - (b.balance || 0),
    },
    // {
    //   title: 'Limits & Usage',
    //   key: 'limits',
    //   width: 180,
    //   render: (_, record) => {
    //     const dailyUsage = record.spending?.daily?.amount || 0;
    //     const monthlyUsage = record.spending?.monthly?.amount || 0;
    //     const dailyLimit = record.settings?.dailyLimit || 0;
    //     const monthlyLimit = record.settings?.monthlyLimit || 0;

    //     const dailyPercentage = dailyLimit > 0 ? ((dailyUsage / dailyLimit) * 100).toFixed(1) : 0;
    //     const monthlyPercentage = monthlyLimit > 0 ? ((monthlyUsage / monthlyLimit) * 100).toFixed(1) : 0;

    //     return (
    //       <div className="space-y-2">
    //         <div>
    //           <div className="flex justify-between text-xs">
    //             <span>Daily</span>
    //             <span>{dailyPercentage}%</span>
    //           </div>
    //           <Progress
    //             percent={dailyPercentage}
    //             size="small"
    //             status={dailyPercentage > 80 ? 'exception' : 'normal'}
    //             showInfo={false}
    //           />
    //           <div className="text-xs text-gray-500">
    //             ₹{dailyUsage?.toLocaleString()} / ₹{dailyLimit?.toLocaleString()}
    //           </div>
    //         </div>
    //         <div>
    //           <div className="flex justify-between text-xs">
    //             <span>Monthly</span>
    //             <span>{monthlyPercentage}%</span>
    //           </div>
    //           <Progress
    //             percent={monthlyPercentage}
    //             size="small"
    //             status={monthlyPercentage > 80 ? 'exception' : 'normal'}
    //             showInfo={false}
    //           />
    //         </div>
    //       </div>
    //     );
    //   },
    // },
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
        <div>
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
          {/* <Tooltip title={record.status === 'frozen' ? 'Unfreeze Wallet' : 'Freeze Wallet'}>
            <Button
              size="small"
              type="text"
              icon={record.status === 'frozen' ? <UnlockOutlined /> : <LockOutlined />}
              onClick={() => console.log('Toggle freeze:', record._id)}
            />
          </Tooltip> */}
          {/* <Dropdown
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
          </Dropdown> */}
        </Space>
      ),
    },
  ];

  // Filter data based on walletType and other filters
  const filteredData = useMemo(() => {
    let filtered = walletData;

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
    const totalFrozen = filteredData.reduce((sum, item) => sum + (item.pendingBalance || 0), 0);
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
    <div className="space-y-4">
      <HelmetSeo
        title="Wallet Management"
        description="Monitor user wallets, balances, transactions, and financial activities"
      />
      <PageHeader
        title="Wallet Management"
        subtitle="Monitor user wallets, balances, transactions, and financial activities"
        actions={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={refetch} loading={loading}>
              Refresh
            </Button>
            <Button type="primary" icon={<DownloadOutlined />}>
              Export
            </Button>
          </Space>
        }
      />

      <WalletStats stats={stats} />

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
          {/* <Option value="frozen">Frozen</Option> */}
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

      <DataTable
        columns={columns}
        tableData={filteredData}
        loading={isLoading}
        isScroll={false}
        pagination={data?.pagination}
        size="middle"
        onPaginationChange={handlePaginationChange}
      />
    </div>
  );
};

export default WalletTable;
