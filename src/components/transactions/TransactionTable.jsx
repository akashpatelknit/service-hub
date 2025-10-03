import { useState, useCallback } from 'react';
import {
  Card,
  Table,
  Space,
  Button,
  Input,
  Select,
  DatePicker,
  Tag,
  Tooltip,
  Badge,
  Dropdown,
  Modal,
  Typography,
  InputNumber,
  Switch,
  Drawer,
  Form,
  Progress,
  Avatar,
} from 'antd';
import {
  SearchOutlined,
  FilterOutlined,
  ExportOutlined,
  ReloadOutlined,
  EyeOutlined,
  DownloadOutlined,
  UserOutlined,
  CheckCircleOutlined,
  StopOutlined,
  ArrowDownOutlined,
  ArrowUpOutlined,
  LockOutlined,
  UnlockOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { capitalize, debounce } from 'lodash';
import { useTransactions } from '@/hooks/queries/useTransactionQueries';
import TransactionStats from '@/components/stats/TransactionStats';
import DataTable from '@/components/table/DataTable';
import PageHeader from '@/components/common/PageHeader';

const { RangePicker } = DatePicker;
const { Text, Title } = Typography;
const { Option } = Select;

const TransactionsTable = () => {
  const [filters, setFilters] = useState({
    page: 1,
    limit: 20,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const [advancedFiltersVisible, setAdvancedFiltersVisible] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [transactionDetailVisible, setTransactionDetailVisible] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const { data, isLoading, refetch } = useTransactions(filters);
  const transactions = data?.transactions || [];
  const pagination = data?.pagination || {};
  const statistics = data?.statistics || {};

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((searchValue) => {
      setFilters((prev) => ({
        ...prev,
        search: searchValue,
        page: 1,
      }));
    }, 500),
    []
  );

  // Handle filter changes
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: 1,
    }));
  };

  const handlePaginationChange = ({ page, limit }) => {
    setFilters((prev) => ({
      ...prev,
      page,
      limit,
    }));
  };
  // Clear all filters
  const clearFilters = () => {
    setFilters({
      page: 1,
      limit: 20,
      sortBy: 'createdAt',
      sortOrder: 'desc',
    });
    setAdvancedFiltersVisible(false);
  };

  // Export functions
  const handleExport = (format) => {
    // Implementation for export functionality
    console.log(`Exporting ${selectedRowKeys.length || transactions.length} transactions as ${format}`);
  };

  // Status color mapping
  const getStatusColor = (status) => {
    const colors = {
      success: 'success',
      pending: 'warning',
      failed: 'error',
      cancelled: 'default',
      refunded: 'purple',
      expired: 'volcano',
      processing: 'blue',
    };
    return colors[status] || 'default';
  };

  // Column definitions
  const columns = [
    {
      title: 'Transaction ID',
      dataIndex: ['references', 'referenceId'],
      key: 'referenceId',
      width: 180,
      fixed: 'left',
      render: (referenceId) => (
        <Text copyable={{ text: referenceId }} style={{ fontSize: '12px', fontFamily: 'monospace' }}>
          {referenceId?.substring(0, 16)}...
        </Text>
      ),
    },
    {
      title: 'User',
      dataIndex: 'userInfo',
      key: 'user',
      width: 200,
      render: (userInfo, record) => (
        <Space>
          <Avatar size="small" icon={<UserOutlined />} />
          <div>
            <div style={{ fontWeight: 500 }}>
              {record.user?.userType === 'Admin' ? record?.user?.userId?.fullName : userInfo?.name || 'Guest'}{' '}
              <Text type="secondary" style={{ fontSize: '12px' }}>
                ({record.user?.userType})
              </Text>
            </div>
          </div>
        </Space>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      width: 150,
      sorter: true,
      render: (amount, record) => {
        const config = {
          credit: { color: 'green', icon: <ArrowDownOutlined />, label: 'Credit' },
          debit: { color: 'red', icon: <ArrowUpOutlined />, label: 'Debit' },
          freeze: { color: 'orange', icon: <LockOutlined />, label: 'Freeze' },
          unfreeze: { color: 'blue', icon: <UnlockOutlined />, label: 'Unfreeze' },
        };
        return (
          <div className="flex items-center gap-2">
            <Text
              strong
              style={{ color: record.transactionType === 'credit' ? '#52c41a' : '#ff4d4f' }}
              className="whitespace-nowrap"
            >
              {record.formattedAmount}
            </Text>
            <Tag color={config[record.transactionType]?.color} icon={config[record.transactionType]?.icon}>
              {config[record.transactionType]?.label}
            </Tag>
          </div>
        );
      },
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status, record) => (
        <Space direction="vertical" size={2}>
          <Tag color={getStatusColor(status)}>{capitalize(status)}</Tag>
          {/* {record.paymentStatusBadge !== status && (
            <Tag size="small" color={getStatusColor(record.paymentStatusBadge)}>
              {capitalize(record.paymentStatusBadge)}
            </Tag>
          )} */}
        </Space>
      ),
    },
    {
      title: 'Payment Method',
      dataIndex: 'paymentMethodDetails',
      key: 'paymentMethod',
      width: 140,
      render: (paymentDetails) => (
        <div>
          <div>{capitalize(paymentDetails.method?.replace('_', ' '))}</div>
        </div>
      ),
    },
    {
      title: 'Purpose',
      dataIndex: 'transactionFor',
      key: 'transactionFor',
      width: 150,
      render: (purpose, record) => (
        <div>
          <Tag color={record.isKYCTransaction ? 'blue' : 'default'}>{capitalize(purpose?.replace('_', ' '))}</Tag>
          {record.isKYCTransaction && record.kycStatus && (
            <div style={{ marginTop: 4 }}>
              {record.kycStatus.isExpired ? (
                <Text type="danger" style={{ fontSize: '11px' }}>
                  Expired
                </Text>
              ) : record.kycStatus.isSubmitted ? (
                <Text type="success" style={{ fontSize: '11px' }}>
                  KYC Submitted
                </Text>
              ) : (
                <Text type="warning" style={{ fontSize: '11px' }}>
                  {record.kycStatus.remainingDays}d left
                </Text>
              )}
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Date & Time',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 160,
      sorter: true,
      render: (date, record) => (
        <div>
          <div>{record.formattedDate}</div>
          <Text type="secondary" style={{ fontSize: '11px' }}>
            {record.formattedTime} • {record.transactionAge}d ago
          </Text>
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 100,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="View Details">
            <Button
              type="text"
              size="small"
              icon={<EyeOutlined />}
              onClick={() => {
                setSelectedTransaction(record);
                setTransactionDetailVisible(true);
              }}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  // Advanced filters form
  const AdvancedFiltersDrawer = () => (
    <Drawer
      title="Advanced Filters"
      placement="right"
      width={500}
      onClose={() => setAdvancedFiltersVisible(false)}
      open={advancedFiltersVisible}
      extra={<Button onClick={clearFilters}>Clear All</Button>}
    >
      <Form layout="vertical">
        <Form.Item label="Status">
          <Select
            placeholder="Select Status"
            allowClear
            mode="multiple"
            value={filters.status?.split(',') || []}
            onChange={(values) => handleFilterChange('status', values?.join(','))}
          >
            <Option value="success">Success</Option>
            <Option value="pending">Pending</Option>
            <Option value="failed">Failed</Option>
            <Option value="cancelled">Cancelled</Option>
            <Option value="refunded">Refunded</Option>
            <Option value="expired">Expired</Option>
            <Option value="processing">Processing</Option>
          </Select>
        </Form.Item>

        <Form.Item label="Transaction Type">
          <Select
            placeholder="Select Type"
            allowClear
            value={filters.transactionType}
            onChange={(value) => handleFilterChange('transactionType', value)}
          >
            <Option value="credit">Credit</Option>
            <Option value="debit">Debit</Option>
          </Select>
        </Form.Item>

        <Form.Item label="Purpose">
          <Select
            placeholder="Select Purpose"
            allowClear
            mode="multiple"
            value={filters.transactionFor?.split(',') || []}
            onChange={(values) => handleFilterChange('transactionFor', values?.join(','))}
          >
            <Option value="wallet_topup">Wallet Topup</Option>
            <Option value="wallet_withdrawal">Wallet Withdrawal</Option>
            <Option value="product_order">Product Order</Option>
            <Option value="service_booking">Service Booking</Option>
            <Option value="subscription">Subscription</Option>
            <Option value="kyc_payment">KYC Payment</Option>
            <Option value="refund">Refund</Option>
          </Select>
        </Form.Item>

        <Form.Item label="Payment Method">
          <Select
            placeholder="Select Payment Method"
            allowClear
            value={filters.paymentMethod}
            onChange={(value) => handleFilterChange('paymentMethod', value)}
          >
            <Option value="upi">UPI</Option>
            <Option value="card">Card</Option>
            <Option value="net_banking">Net Banking</Option>
            <Option value="wallet">Wallet</Option>
            <Option value="cash">Cash</Option>
          </Select>
        </Form.Item>

        <Form.Item label="Date Range">
          <RangePicker
            style={{ width: '100%' }}
            value={filters.dateFrom && filters.dateTo ? [dayjs(filters.dateFrom), dayjs(filters.dateTo)] : null}
            onChange={(dates) => {
              if (dates) {
                handleFilterChange('dateFrom', dates[0].format('YYYY-MM-DD'));
                handleFilterChange('dateTo', dates[1].format('YYYY-MM-DD'));
              } else {
                handleFilterChange('dateFrom', undefined);
                handleFilterChange('dateTo', undefined);
              }
            }}
          />
        </Form.Item>

        <Form.Item label="Amount Range">
          <Space direction="vertical" style={{ width: '100%' }}>
            <Select
              placeholder="Preset Ranges"
              allowClear
              value={filters.amountRange}
              onChange={(value) => handleFilterChange('amountRange', value)}
            >
              <Option value="micro">Micro (&lt; ₹100)</Option>
              <Option value="small">Small (₹100 - ₹1K)</Option>
              <Option value="medium">Medium (₹1K - ₹10K)</Option>
              <Option value="large">Large (₹10K - ₹1L)</Option>
              <Option value="huge">Huge (&gt; ₹1L)</Option>
            </Select>
            <Space>
              <InputNumber
                placeholder="Min Amount"
                style={{ width: '50%' }}
                value={filters.minAmount}
                onChange={(value) => handleFilterChange('minAmount', value)}
              />
              <InputNumber
                placeholder="Max Amount"
                style={{ width: '50%' }}
                value={filters.maxAmount}
                onChange={(value) => handleFilterChange('maxAmount', value)}
              />
            </Space>
          </Space>
        </Form.Item>

        <Form.Item label="Risk & Security">
          <Space direction="vertical" style={{ width: '100%' }}>
            <div>
              <Text>Show only flagged transactions</Text>
              <Switch
                checked={filters.isFlagged === 'true'}
                onChange={(checked) => handleFilterChange('isFlagged', checked ? 'true' : undefined)}
                style={{ marginLeft: 8 }}
              />
            </div>
            <InputNumber
              placeholder="Min Risk Score"
              style={{ width: '100%' }}
              value={filters.riskScore}
              onChange={(value) => handleFilterChange('riskScore', value)}
              min={0}
              max={100}
            />
          </Space>
        </Form.Item>

        <Form.Item label="Special Filters">
          <Space direction="vertical" style={{ width: '100%' }}>
            <div>
              <Text>KYC Payments Only</Text>
              <Switch
                checked={filters.isKYCPayment === 'true'}
                onChange={(checked) => handleFilterChange('isKYCPayment', checked ? 'true' : undefined)}
                style={{ marginLeft: 8 }}
              />
            </div>
            <div>
              <Text>Show Refunds Only</Text>
              <Switch
                checked={filters.hasRefunds === 'true'}
                onChange={(checked) => handleFilterChange('hasRefunds', checked ? 'true' : undefined)}
                style={{ marginLeft: 8 }}
              />
            </div>
            <div>
              <Text>Reconciled Only</Text>
              <Switch
                checked={filters.isReconciled === 'true'}
                onChange={(checked) => handleFilterChange('isReconciled', checked ? 'true' : undefined)}
                style={{ marginLeft: 8 }}
              />
            </div>
          </Space>
        </Form.Item>
      </Form>
    </Drawer>
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="Transaction Management"
        subtitle="Monitor and manage all financial transactions, payments, and wallet activities"
        actions={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={refetch} loading={isLoading}>
              Refresh
            </Button>
            <Button type="primary" icon={<DownloadOutlined />}>
              Export
            </Button>
          </Space>
        }
      />
      <TransactionStats statistics={statistics} />
      <Card
        title={
          <Space>
            <Title level={4} style={{ margin: 0 }}>
              Transactions
            </Title>
            <Badge count={pagination.totalTransactions} />
          </Space>
        }
        extra={
          <Space>
            <Input
              placeholder="Search transactions..."
              prefix={<SearchOutlined />}
              style={{ width: 250 }}
              onChange={(e) => debouncedSearch(e.target.value)}
              allowClear
            />

            <Select
              placeholder="Quick Status Filter"
              style={{ width: 140 }}
              allowClear
              value={filters.status}
              onChange={(value) => handleFilterChange('status', value)}
            >
              <Option value="success">Success</Option>
              <Option value="pending">Pending</Option>
              <Option value="failed">Failed</Option>
            </Select>

            <Button
              icon={<FilterOutlined />}
              onClick={() => setAdvancedFiltersVisible(true)}
              type={Object.keys(filters).length > 4 ? 'primary' : 'default'}
            >
              Advanced Filters
              {Object.keys(filters).length > 4 && <Badge count={Object.keys(filters).length - 4} size="small" />}
            </Button>

            <Dropdown
              menu={{
                items: [
                  { key: 'csv', label: 'Export as CSV', icon: <DownloadOutlined /> },
                  { key: 'excel', label: 'Export as Excel', icon: <DownloadOutlined /> },
                  { key: 'pdf', label: 'Export as PDF', icon: <DownloadOutlined /> },
                ],
                onClick: ({ key }) => handleExport(key),
              }}
            >
              <Button icon={<ExportOutlined />}>
                Export {selectedRowKeys.length > 0 && `(${selectedRowKeys.length})`}
              </Button>
            </Dropdown>

            <Button icon={<ReloadOutlined />} onClick={refetch} />
          </Space>
        }
        styles={{ body: { padding: 0 } }}
      >
        <DataTable
          columns={columns}
          tableData={transactions}
          rowKey="_id"
          loading={isLoading}
          pagination={pagination}
          onPaginationChange={handlePaginationChange}
        />
      </Card>

      <AdvancedFiltersDrawer />

      {/* Transaction Detail Modal */}
      <Modal
        title="Transaction Details"
        open={transactionDetailVisible}
        onCancel={() => setTransactionDetailVisible(false)}
        footer={null}
        width={500}
        styles={{ header: { paddingLeft: 16 } }}
      >
        {selectedTransaction && (
          <div className="p-4">
            {/* Transaction detail content would go here */}
            <p>Transaction ID: {selectedTransaction.references?.referenceId}</p>
            <p>Amount: {selectedTransaction.formattedAmount}</p>
            <p>Status: {selectedTransaction.status}</p>
            {/* Add more transaction details */}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TransactionsTable;
