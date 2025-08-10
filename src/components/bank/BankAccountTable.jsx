import { useState, useMemo } from 'react';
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
  Badge,
  Progress,
  Steps,
} from 'antd';

import {
  SearchOutlined,
  EyeOutlined,
  EditOutlined,
  MoreOutlined,
  BankOutlined,
  UserOutlined,
  ShopOutlined,
  CrownOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  StarOutlined,
  ReloadOutlined,
  ExportOutlined,
  DollarOutlined,
} from '@ant-design/icons';

import { useNavigate } from 'react-router-dom';
import { useAllBankAccounts } from '../../hooks/queries/useBankAccounts';
import { isArray } from 'lodash';

const { Text } = Typography;
const { Option } = Select;
const { Step } = Steps;

const BankAccountTable = ({ accountType = 'all', title = 'Bank Account Management' }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [verificationFilter, setVerificationFilter] = useState('all');
  const [accountTypeFilter, setAccountTypeFilter] = useState('all');
  const [userTypeFilter, setUserTypeFilter] = useState('all');
  const [bankFilter, setBankFilter] = useState('all');

  const { data: bankAccounts, isLoading } = useAllBankAccounts({ status: accountType });

  const data = isArray(bankAccounts) ? bankAccounts : [];

  // Status configurations
  const verificationStatusConfig = {
    pending: { color: 'orange', label: 'Pending', icon: <ClockCircleOutlined /> },
    in_progress: { color: 'blue', label: 'In Progress', icon: <ExclamationCircleOutlined /> },
    verified: { color: 'green', label: 'Verified', icon: <CheckCircleOutlined /> },
    rejected: { color: 'red', label: 'Rejected', icon: <CloseCircleOutlined /> },
  };

  const accountTypeConfig = {
    savings: { color: 'blue', label: 'Savings' },
    current: { color: 'purple', label: 'Current' },
    salary: { color: 'green', label: 'Salary' },
    overdraft: { color: 'orange', label: 'Overdraft' },
    nri: { color: 'gold', label: 'NRI' },
  };

  const userTypeConfig = {
    User: { color: 'blue', icon: <UserOutlined />, label: 'Customer' },
    Vendor: { color: 'purple', icon: <ShopOutlined />, label: 'Vendor' },
    Admin: { color: 'gold', icon: <CrownOutlined />, label: 'Admin' },
  };

  const columns = [
    {
      title: 'Account Holder',
      key: 'accountHolder',
      width: 250,
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <Avatar
            size={40}
            icon={userTypeConfig[record.userType]?.icon}
            style={{ backgroundColor: userTypeConfig[record.userType]?.color }}
          />
          <div>
            <div className="font-semibold text-gray-900 flex items-center gap-2">
              {record.accountHolderName}
              {record.isPrimary && <StarOutlined className="text-yellow-500 text-xs" />}
            </div>
            <div className="text-xs text-gray-500">{record.userId?.email}</div>
            <div className="flex items-center gap-2 mt-1">
              <Tag color={userTypeConfig[record.userType]?.color} size="small">
                {userTypeConfig[record.userType]?.label}
              </Tag>
              {record.isPrimary && (
                <Tag color="gold" size="small">
                  Primary
                </Tag>
              )}
            </div>
          </div>
        </div>
      ),
      sorter: (a, b) => (a.accountHolderName || '').localeCompare(b.accountHolderName || ''),
    },
    {
      title: 'Account Details',
      key: 'accountDetails',
      width: 200,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="font-medium text-gray-900">{record.maskedAccountNumber}</div>
          <div className="text-sm text-blue-600">{record.ifscCode}</div>
          <Tag color={accountTypeConfig[record.accountType]?.color} size="small">
            {accountTypeConfig[record.accountType]?.label}
          </Tag>
        </div>
      ),
    },
    {
      title: 'Bank Details',
      key: 'bankDetails',
      width: 180,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="font-medium text-gray-900 flex items-center gap-1">
            <BankOutlined className="text-blue-500" />
            {record.bankName}
          </div>
          <div className="text-sm text-gray-600">{record.branchName}</div>
        </div>
      ),
      sorter: (a, b) => (a.bankName || '').localeCompare(b.bankName || ''),
    },
    {
      title: 'Verification Status',
      key: 'verification',
      width: 160,
      render: (_, record) => {
        const config = verificationStatusConfig[record.verification?.status] || verificationStatusConfig.pending;

        return (
          <div className="space-y-2">
            <Tag color={config.color} icon={config.icon}>
              {config.label}
            </Tag>
            {record.verification?.method && (
              <div className="text-xs text-gray-500 capitalize">via {record.verification.method.replace('_', ' ')}</div>
            )}
            {record.verification?.status === 'verified' && record.verification?.verifiedAt && (
              <div className="text-xs text-green-600">
                {new Date(record.verification.verifiedAt).toLocaleDateString()}
              </div>
            )}
            {record.verification?.status === 'rejected' && record.verification?.rejectionReason && (
              <Tooltip title={record.verification.rejectionReason}>
                <div className="text-xs text-red-600 truncate">{record.verification.rejectionReason}</div>
              </Tooltip>
            )}
          </div>
        );
      },
      filters: Object.keys(verificationStatusConfig).map((key) => ({
        text: verificationStatusConfig[key].label,
        value: key,
      })),
      onFilter: (value, record) => record.verification?.status === value,
    },
    {
      title: 'Usage Statistics',
      key: 'usage',
      width: 150,
      render: (_, record) => {
        const successRate =
          record.usage?.totalTransfers > 0
            ? (
                ((record.usage.totalTransfers - record.usage.failedTransfers) / record.usage.totalTransfers) *
                100
              ).toFixed(1)
            : 100;

        return (
          <div className="space-y-2">
            <div>
              <div className="text-sm font-medium text-gray-900">{record.usage?.totalTransfers || 0} transfers</div>
              <div className="text-xs text-gray-500">₹{(record.usage?.totalAmount || 0).toLocaleString()}</div>
            </div>
            {record.usage?.totalTransfers > 0 && (
              <div>
                <div className="flex justify-between text-xs">
                  <span>Success Rate</span>
                  <span>{successRate}%</span>
                </div>
                <Progress
                  percent={successRate}
                  size="small"
                  status={successRate < 80 ? 'exception' : 'normal'}
                  showInfo={false}
                />
              </div>
            )}
            {record.usage?.lastUsedAt && (
              <div className="text-xs text-gray-500">
                Last: {new Date(record.usage.lastUsedAt).toLocaleDateString()}
              </div>
            )}
          </div>
        );
      },
    },
    {
      title: 'Limits',
      key: 'limits',
      width: 120,
      render: (_, record) => (
        <div className="space-y-1 text-center">
          <div>
            <div className="text-sm font-medium text-gray-900">
              ₹{(record.limits?.dailyLimit || 0).toLocaleString()}
            </div>
            <div className="text-xs text-gray-500">Daily</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">₹{(record.limits?.monthlyLimit || 0).toLocaleString()}</div>
            <div className="text-xs text-gray-500">Monthly</div>
          </div>
        </div>
      ),
    },
    {
      title: 'Status',
      key: 'status',
      width: 100,
      render: (_, record) => (
        <div className="text-center">
          <Badge status={record.isActive ? 'success' : 'error'} text={record.isActive ? 'Active' : 'Inactive'} />
          {!record.isActive && <div className="text-xs text-red-500 mt-1">Disabled</div>}
        </div>
      ),
      filters: [
        { text: 'Active', value: true },
        { text: 'Inactive', value: false },
      ],
      onFilter: (value, record) => record.isActive === value,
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
              onClick={() => navigate(`/bank-accounts/${record?._id}`)}
            />
          </Tooltip>
          <Tooltip title="Edit Account">
            <Button
              size="small"
              type="text"
              icon={<EditOutlined />}
              onClick={() => console.log('Edit account:', record._id)}
            />
          </Tooltip>
          <Dropdown
            menu={{
              items: [
                ...(record.verification?.status === 'pending'
                  ? [
                      {
                        key: 'verify',
                        label: 'Verify Account',
                        icon: <CheckCircleOutlined />,
                        onClick: () => console.log('Verify account:', record._id),
                      },
                      {
                        key: 'reject',
                        label: 'Reject Account',
                        icon: <CloseCircleOutlined />,
                        onClick: () => console.log('Reject account:', record._id),
                      },
                    ]
                  : []),
                {
                  key: 'setPrimary',
                  label: 'Set as Primary',
                  icon: <StarOutlined />,
                  disabled: record.isPrimary,
                  onClick: () => console.log('Set primary:', record._id),
                },
                {
                  key: 'limits',
                  label: 'Edit Limits',
                  icon: <DollarOutlined />,
                  onClick: () => console.log('Edit limits:', record._id),
                },
                {
                  key: 'deactivate',
                  label: record.isActive ? 'Deactivate' : 'Activate',
                  icon: record.isActive ? <CloseCircleOutlined /> : <CheckCircleOutlined />,
                  onClick: () => console.log('Toggle activation:', record._id),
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

  // Filter data based on accountType and other filters
  const filteredData = useMemo(() => {
    let filtered = data;

    // Filter by account type
    if (accountType !== 'all') {
      switch (accountType) {
        case 'pending':
          filtered = filtered.filter((item) => item.verification?.status === 'pending');
          break;
        case 'verified':
          filtered = filtered.filter((item) => item.verification?.status === 'verified');
          break;
        case 'rejected':
          filtered = filtered.filter((item) => item.verification?.status === 'rejected');
          break;
        case 'primary':
          filtered = filtered.filter((item) => item.isPrimary === true);
          break;
        default:
          break;
      }
    }

    // Search filter
    if (search) {
      const searchTerm = search.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.accountHolderName?.toLowerCase().includes(searchTerm) ||
          item.userId?.firstName?.toLowerCase().includes(searchTerm) ||
          item.userId?.lastName?.toLowerCase().includes(searchTerm) ||
          item.userId?.email?.toLowerCase().includes(searchTerm) ||
          item.bankName?.toLowerCase().includes(searchTerm) ||
          item.ifscCode?.toLowerCase().includes(searchTerm) ||
          item.maskedAccountNumber?.includes(searchTerm)
      );
    }

    // Verification filter
    if (verificationFilter !== 'all') {
      filtered = filtered.filter((item) => item.verification?.status === verificationFilter);
    }

    // Account type filter
    if (accountTypeFilter !== 'all') {
      filtered = filtered.filter((item) => item.accountType === accountTypeFilter);
    }

    // User type filter
    if (userTypeFilter !== 'all') {
      filtered = filtered.filter((item) => item.userType === userTypeFilter);
    }

    // Bank filter
    if (bankFilter !== 'all') {
      filtered = filtered.filter((item) => item.bankName === bankFilter);
    }

    return filtered;
  }, [data, accountType, search, verificationFilter, accountTypeFilter, userTypeFilter, bankFilter]);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = filteredData.length;
    const verified = filteredData.filter((item) => item.verification?.status === 'verified').length;
    const pending = filteredData.filter((item) => item.verification?.status === 'pending').length;
    const primary = filteredData.filter((item) => item.isPrimary === true).length;
    const active = filteredData.filter((item) => item.isActive === true).length;

    return { total, verified, pending, primary, active };
  }, [filteredData]);

  // Get unique banks for filter
  const uniqueBanks = [...new Set(data.map((item) => item.bankName))].filter(Boolean);

  const clearFilters = () => {
    setSearch('');
    setVerificationFilter('all');
    setAccountTypeFilter('all');
    setUserTypeFilter('all');
    setBankFilter('all');
  };

  const hasActiveFilters =
    search ||
    verificationFilter !== 'all' ||
    accountTypeFilter !== 'all' ||
    userTypeFilter !== 'all' ||
    bankFilter !== 'all';

  return (
    <div className="space-y-6">
      {/* Main Table */}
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3">
            <div className="lg:col-span-2">
              <Input
                placeholder="Search accounts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                prefix={<SearchOutlined className="text-gray-400" />}
                allowClear
              />
            </div>
            <Select
              placeholder="Verification"
              value={verificationFilter}
              onChange={setVerificationFilter}
              className="w-full"
            >
              <Option value="all">All Status</Option>
              <Option value="pending">Pending</Option>
              <Option value="verified">Verified</Option>
              <Option value="rejected">Rejected</Option>
            </Select>
            <Select
              placeholder="Account Type"
              value={accountTypeFilter}
              onChange={setAccountTypeFilter}
              className="w-full"
            >
              <Option value="all">All Types</Option>
              <Option value="savings">Savings</Option>
              <Option value="current">Current</Option>
              <Option value="salary">Salary</Option>
            </Select>
            <Select placeholder="User Type" value={userTypeFilter} onChange={setUserTypeFilter} className="w-full">
              <Option value="all">All Users</Option>
              <Option value="User">Customers</Option>
              <Option value="Vendor">Vendors</Option>
              <Option value="Admin">Admins</Option>
            </Select>
            <Select placeholder="Bank" value={bankFilter} onChange={setBankFilter} className="w-full">
              <Option value="all">All Banks</Option>
              {uniqueBanks.map((bank) => (
                <Option key={bank} value={bank}>
                  {bank}
                </Option>
              ))}
            </Select>
          </div>

          {hasActiveFilters && (
            <div className="mt-3 flex justify-between items-center">
              <Text type="secondary" className="text-sm">
                Showing {filteredData.length} of {data.length} accounts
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
          loading={isLoading}
          scroll={{ x: 1200 }}
          pagination={{
            total: filteredData.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} accounts`,
            style: { marginRight: 16, marginBottom: 16, marginTop: 16 },
          }}
          size="middle"
          rowClassName={(record) => (record.isPrimary ? 'bg-yellow-50' : '')}
        />
      </Card>
    </div>
  );
};

export default BankAccountTable;
