import React, { useState, useMemo, useCallback, useEffect } from 'react';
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
  Statistic,
  Row,
  Col,
  Typography,
  Divider,
  InputNumber,
  Switch,
  Drawer,
  Form,
  Alert,
  Progress,
  Avatar,
} from 'antd';
import {
  SearchOutlined,
  FilterOutlined,
  ExportOutlined,
  ReloadOutlined,
  SettingOutlined,
  EyeOutlined,
  DownloadOutlined,
  DollarCircleOutlined,
  UserOutlined,
  CalendarOutlined,
  BankOutlined,
  SafetyOutlined,
  WarningOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  StopOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { capitalize, debounce } from 'lodash';
import { useTransactions } from '@/hooks/queries/useTransactionQueries';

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
  const [columnSettings, setColumnSettings] = useState({});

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

  // Handle table changes (pagination, sorting)
  const handleTableChange = (paginationInfo, filtersInfo, sorter) => {
    setFilters((prev) => ({
      ...prev,
      page: paginationInfo.current,
      limit: paginationInfo.pageSize,
      sortBy: sorter.field || 'createdAt',
      sortOrder: sorter.order === 'ascend' ? 'asc' : 'desc',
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

  // Risk level color mapping
  const getRiskColor = (riskLevel) => {
    const colors = {
      high: 'red',
      medium: 'orange',
      low: 'green',
    };
    return colors[riskLevel] || 'default';
  };

  // Transaction type icon
  const getTransactionIcon = (type) => {
    return type === 'credit' ? (
      <CheckCircleOutlined style={{ color: '#52c41a' }} />
    ) : (
      <StopOutlined style={{ color: '#ff4d4f' }} />
    );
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
            <div style={{ fontWeight: 500 }}>{userInfo?.name || 'Guest'}</div>
            <Text type="secondary" style={{ fontSize: '12px' }}>
              {record.user?.userType}
            </Text>
          </div>
        </Space>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      width: 120,
      sorter: true,
      render: (amount, record) => (
        <div>
          <Space>
            {getTransactionIcon(record.transactionType)}
            <Text strong style={{ color: record.transactionType === 'credit' ? '#52c41a' : '#ff4d4f' }}>
              {record.formattedAmount}
            </Text>
          </Space>
          {record.totalFees > 0 && (
            <div>
              <Text type="secondary" style={{ fontSize: '11px' }}>
                Fees: ₹{record.totalFees}
              </Text>
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status, record) => (
        <Space direction="vertical" size={2}>
          <Tag color={getStatusColor(status)}>{capitalize(status)}</Tag>
          {record.paymentStatusBadge !== status && (
            <Tag size="small" color={getStatusColor(record.paymentStatusBadge)}>
              {capitalize(record.paymentStatusBadge)}
            </Tag>
          )}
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
          {paymentDetails.gateway && (
            <Text type="secondary" style={{ fontSize: '11px' }}>
              via {capitalize(paymentDetails.gateway)}
            </Text>
          )}
          {paymentDetails.last4 && (
            <Text type="secondary" style={{ fontSize: '11px' }}>
              •••• {paymentDetails.last4}
            </Text>
          )}
        </div>
      ),
    },
    {
      title: 'Purpose',
      dataIndex: 'transactionFor',
      key: 'transactionFor',
      width: 140,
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
      title: 'Risk & Flags',
      dataIndex: 'riskAssessment',
      key: 'risk',
      width: 120,
      render: (risk, record) => (
        <Space direction="vertical" size={2}>
          {risk?.riskScore !== undefined && (
            <div>
              <Progress
                percent={risk.riskScore}
                size="small"
                strokeColor={getRiskColor(record.riskLevel)}
                showInfo={false}
              />
              <Text style={{ fontSize: '11px' }}>
                {risk.riskScore}% {record.riskLevel}
              </Text>
            </div>
          )}
          {risk?.isFlagged && <Badge status="error" text={<Text style={{ fontSize: '11px' }}>Flagged</Text>} />}
        </Space>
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
      width={400}
      onClose={() => setAdvancedFiltersVisible(false)}
      open={advancedFiltersVisible}
      extra={
        <Space>
          <Button onClick={clearFilters}>Clear All</Button>
          <Button type="primary" onClick={() => setAdvancedFiltersVisible(false)}>
            Apply Filters
          </Button>
        </Space>
      }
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

  // Statistics cards
  const StatisticsCards = () => (
    <Row gutter={16} style={{ marginBottom: 16 }}>
      <Col span={4}>
        <Card size="small">
          <Statistic
            title="Total Volume"
            value={statistics.volume?.totalVolume || 0}
            prefix={<DollarCircleOutlined />}
            precision={0}
            valueStyle={{ fontSize: '16px' }}
          />
        </Card>
      </Col>
      <Col span={4}>
        <Card size="small">
          <Statistic
            title="Successful"
            value={statistics.successful || 0}
            suffix={`/ ${statistics.total || 0}`}
            valueStyle={{ fontSize: '16px', color: '#52c41a' }}
          />
        </Card>
      </Col>
      <Col span={4}>
        <Card size="small">
          <Statistic
            title="Failed"
            value={statistics.failed || 0}
            valueStyle={{ fontSize: '16px', color: '#ff4d4f' }}
          />
        </Card>
      </Col>
      <Col span={4}>
        <Card size="small">
          <Statistic
            title="Pending"
            value={statistics.pending || 0}
            valueStyle={{ fontSize: '16px', color: '#faad14' }}
          />
        </Card>
      </Col>
      <Col span={4}>
        <Card size="small">
          <Statistic
            title="KYC Payments"
            value={statistics.kyc || 0}
            prefix={<SafetyOutlined />}
            valueStyle={{ fontSize: '16px' }}
          />
        </Card>
      </Col>
      <Col span={4}>
        <Card size="small">
          <Statistic
            title="Flagged"
            value={statistics.flagged || 0}
            prefix={<WarningOutlined />}
            valueStyle={{ fontSize: '16px', color: '#ff4d4f' }}
          />
        </Card>
      </Col>
    </Row>
  );

  // Row selection
  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
    getCheckboxProps: (record) => ({
      disabled: record.status === 'processing',
    }),
  };

  return (
    <div>
      <StatisticsCards />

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
      >
        {/* Active filters display */}
        {Object.keys(filters).length > 4 && (
          <Alert
            message={
              <Space wrap>
                <Text>Active filters:</Text>
                {Object.entries(filters)
                  .filter(([key, value]) => !['page', 'limit', 'sortBy', 'sortOrder'].includes(key) && value)
                  .map(([key, value]) => (
                    <Tag key={key} closable onClose={() => handleFilterChange(key, undefined)}>
                      {key}: {Array.isArray(value) ? value.join(', ') : value}
                    </Tag>
                  ))}
              </Space>
            }
            type="info"
            style={{ marginBottom: 16 }}
            showIcon
            closable
            onClose={clearFilters}
          />
        )}

        <Table
          columns={columns}
          dataSource={transactions}
          rowKey="_id"
          loading={isLoading}
          rowSelection={rowSelection}
          scroll={{ x: 1400 }}
          size="middle"
          pagination={{
            current: pagination.currentPage,
            pageSize: pagination.limit,
            total: pagination.totalTransactions,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} transactions`,
            pageSizeOptions: ['10', '20', '50', '100'],
          }}
          onChange={handleTableChange}
          rowClassName={(record) => {
            if (record.riskAssessment?.isFlagged) return 'flagged-row';
            if (record.status === 'failed') return 'failed-row';
            return '';
          }}
        />
      </Card>

      <AdvancedFiltersDrawer />

      {/* Transaction Detail Modal */}
      <Modal
        title="Transaction Details"
        open={transactionDetailVisible}
        onCancel={() => setTransactionDetailVisible(false)}
        footer={null}
        width={800}
      >
        {selectedTransaction && (
          <div>
            {/* Transaction detail content would go here */}
            <p>Transaction ID: {selectedTransaction.references?.referenceId}</p>
            <p>Amount: {selectedTransaction.formattedAmount}</p>
            <p>Status: {selectedTransaction.status}</p>
            {/* Add more transaction details */}
          </div>
        )}
      </Modal>

      <style jsx>{`
        .flagged-row {
          background-color: #fff2e8 !important;
        }
        .failed-row {
          background-color: #fff1f0 !important;
        }
        .ant-table-tbody > tr.ant-table-row:hover > td {
          background-color: #e6f7ff !important;
        }
      `}</style>
    </div>
  );
};

export default TransactionsTable;
