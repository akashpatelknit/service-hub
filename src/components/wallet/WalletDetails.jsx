import React, { useState } from 'react';
import {
  Card,
  Row,
  Col,
  Statistic,
  Table,
  Tag,
  Button,
  Space,
  Typography,
  Avatar,
  Descriptions,
  Progress,
  Alert,
  Modal,
  Form,
  InputNumber,
  Select,
  Input,
  Tabs,
  Timeline,
  Badge,
} from 'antd';
import {
  WalletOutlined,
  UserOutlined,
  ShopOutlined,
  CrownOutlined,
  DollarOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  LockOutlined,
  UnlockOutlined,
  EditOutlined,
  HistoryOutlined,
  ExclamationCircleOutlined,
  CheckCircleOutlined,
  StopOutlined,
  TransactionOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

const WalletDetails = ({ walletId = '1' }) => {
  const [loading, setLoading] = useState(false);
  const [editLimitsVisible, setEditLimitsVisible] = useState(false);
  const [adjustBalanceVisible, setAdjustBalanceVisible] = useState(false);
  const [form] = Form.useForm();

  // Mock wallet data
  const walletData = {
    _id: '1',
    userId: {
      _id: 'user1',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      phoneNumber: '+1234567890',
      profileImage: null,
    },
    userType: 'User',
    balance: 15750.5,
    frozenBalance: 1250.0,
    currency: 'INR',
    status: 'active',
    settings: {
      dailyLimit: 50000,
      monthlyLimit: 500000,
      autoFreeze: false,
    },
    spending: {
      daily: { amount: 5500, date: '2025-08-10' },
      monthly: { amount: 85000, month: 7, year: 2025 },
    },
    recentTransactions: ['tx1', 'tx2', 'tx3', 'tx4', 'tx5'],
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-08-10T15:30:00Z',
  };

  // Mock transaction data
  const transactions = [
    {
      _id: 'tx1',
      type: 'credit',
      amount: 2500.0,
      description: 'Payment received from booking #BK123',
      status: 'completed',
      createdAt: '2025-08-10T14:30:00Z',
      balanceAfter: 15750.5,
    },
    {
      _id: 'tx2',
      type: 'debit',
      amount: 500.0,
      description: 'Service fee deduction',
      status: 'completed',
      createdAt: '2025-08-10T12:15:00Z',
      balanceAfter: 13250.5,
    },
    {
      _id: 'tx3',
      type: 'debit',
      amount: 1000.0,
      description: 'Bank transfer to HDFC Bank',
      status: 'pending',
      createdAt: '2025-08-10T10:00:00Z',
      balanceAfter: 13750.5,
    },
    {
      _id: 'tx4',
      type: 'credit',
      amount: 5000.0,
      description: 'Wallet top-up via UPI',
      status: 'completed',
      createdAt: '2025-08-09T16:45:00Z',
      balanceAfter: 14750.5,
    },
    {
      _id: 'tx5',
      type: 'freeze',
      amount: 1250.0,
      description: 'Amount frozen due to dispute',
      status: 'completed',
      createdAt: '2025-08-09T11:20:00Z',
      balanceAfter: 9750.5,
    },
  ];

  // User type configurations
  const userTypeConfig = {
    User: { color: 'blue', icon: <UserOutlined />, label: 'Customer' },
    Vendor: { color: 'purple', icon: <ShopOutlined />, label: 'Vendor' },
    Admin: { color: 'gold', icon: <CrownOutlined />, label: 'Admin' },
  };

  const statusConfig = {
    active: { color: 'green', label: 'Active', icon: <CheckCircleOutlined /> },
    suspended: { color: 'orange', label: 'Suspended', icon: <ExclamationCircleOutlined /> },
    frozen: { color: 'red', label: 'Frozen', icon: <StopOutlined /> },
  };

  const availableBalance = walletData.balance - walletData.frozenBalance;
  const dailyUsagePercentage = ((walletData.spending.daily.amount / walletData.settings.dailyLimit) * 100).toFixed(1);
  const monthlyUsagePercentage = (
    (walletData.spending.monthly.amount / walletData.settings.monthlyLimit) *
    100
  ).toFixed(1);

  const transactionColumns = [
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      width: 100,
      render: (type) => {
        const config = {
          credit: { color: 'green', icon: <ArrowDownOutlined />, label: 'Credit' },
          debit: { color: 'red', icon: <ArrowUpOutlined />, label: 'Debit' },
          freeze: { color: 'orange', icon: <LockOutlined />, label: 'Freeze' },
          unfreeze: { color: 'blue', icon: <UnlockOutlined />, label: 'Unfreeze' },
        };
        return (
          <Tag color={config[type]?.color} icon={config[type]?.icon}>
            {config[type]?.label}
          </Tag>
        );
      },
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      width: 120,
      render: (amount, record) => (
        <Text strong className={record.type === 'credit' ? 'text-green-600' : 'text-red-600'}>
          {record.type === 'credit' ? '+' : '-'}₹{amount.toLocaleString()}
        </Text>
      ),
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => (
        <Tag color={status === 'completed' ? 'green' : status === 'pending' ? 'orange' : 'red'}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Tag>
      ),
    },
    {
      title: 'Balance After',
      dataIndex: 'balanceAfter',
      key: 'balanceAfter',
      width: 130,
      render: (balance) => <Text className="text-gray-600">₹{balance.toLocaleString()}</Text>,
    },
    {
      title: 'Date',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 120,
      render: (date) => (
        <div>
          <div className="text-sm">{new Date(date).toLocaleDateString()}</div>
          <div className="text-xs text-gray-500">{new Date(date).toLocaleTimeString()}</div>
        </div>
      ),
    },
  ];

  const handleEditLimits = (values) => {
    console.log('Edit limits:', values);
    setEditLimitsVisible(false);
  };

  const handleAdjustBalance = (values) => {
    console.log('Adjust balance:', values);
    setAdjustBalanceVisible(false);
  };

  const handleFreezeWallet = () => {
    Modal.confirm({
      title: 'Freeze Wallet',
      content: 'Are you sure you want to freeze this wallet? This will suspend all transactions.',
      okText: 'Freeze',
      okType: 'danger',
      onOk: () => {
        console.log('Freeze wallet:', walletId);
      },
    });
  };

  const handleSuspendWallet = () => {
    Modal.confirm({
      title: 'Suspend Wallet',
      content: 'Are you sure you want to suspend this wallet?',
      okText: 'Suspend',
      okType: 'danger',
      onOk: () => {
        console.log('Suspend wallet:', walletId);
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar
              size={64}
              icon={userTypeConfig[walletData.userType]?.icon}
              style={{ backgroundColor: userTypeConfig[walletData.userType]?.color }}
            />
            <div>
              <Title level={3} className="!mb-1">
                {walletData.userId.firstName} {walletData.userId.lastName}
              </Title>
              <Text type="secondary" className="text-lg">
                {walletData.userId.email}
              </Text>
              <div className="flex items-center gap-2 mt-2">
                <Tag color={userTypeConfig[walletData.userType]?.color}>
                  {userTypeConfig[walletData.userType]?.label}
                </Tag>
                <Tag color={statusConfig[walletData.status]?.color} icon={statusConfig[walletData.status]?.icon}>
                  {statusConfig[walletData.status]?.label}
                </Tag>
              </div>
            </div>
          </div>
          <Space>
            <Button icon={<EditOutlined />} onClick={() => setEditLimitsVisible(true)}>
              Edit Limits
            </Button>
            <Button icon={<DollarOutlined />} onClick={() => setAdjustBalanceVisible(true)}>
              Adjust Balance
            </Button>
            <Button danger icon={<LockOutlined />} onClick={handleFreezeWallet}>
              Freeze Wallet
            </Button>
          </Space>
        </div>
      </Card>

      {/* Balance Overview */}
      <Row gutter={16}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Total Balance"
              value={walletData.balance}
              prefix="₹"
              precision={2}
              valueStyle={{ color: '#1890ff', fontSize: '24px' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Available Balance"
              value={availableBalance}
              prefix="₹"
              precision={2}
              valueStyle={{ color: '#52c41a', fontSize: '24px' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Frozen Amount"
              value={walletData.frozenBalance}
              prefix="₹"
              precision={2}
              valueStyle={{ color: '#fa8c16', fontSize: '24px' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Recent Transactions"
              value={walletData.recentTransactions.length}
              valueStyle={{ fontSize: '24px' }}
              suffix={<TransactionOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* Detailed Information */}
      <Row gutter={16}>
        <Col xs={24} lg={16}>
          <Card title="Wallet Information">
            <Descriptions column={2} bordered size="small">
              <Descriptions.Item label="Wallet ID">{walletData._id}</Descriptions.Item>
              <Descriptions.Item label="Currency">
                <Tag color="blue">{walletData.currency}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="User ID">{walletData.userId._id}</Descriptions.Item>
              <Descriptions.Item label="Phone">{walletData.userId.phoneNumber}</Descriptions.Item>
              <Descriptions.Item label="Created">
                {new Date(walletData.createdAt).toLocaleDateString()}
              </Descriptions.Item>
              <Descriptions.Item label="Last Updated">
                {new Date(walletData.updatedAt).toLocaleDateString()}
              </Descriptions.Item>
              <Descriptions.Item label="Auto Freeze">
                <Badge
                  status={walletData.settings.autoFreeze ? 'success' : 'default'}
                  text={walletData.settings.autoFreeze ? 'Enabled' : 'Disabled'}
                />
              </Descriptions.Item>
              <Descriptions.Item label="Status">
                <Tag color={statusConfig[walletData.status]?.color} icon={statusConfig[walletData.status]?.icon}>
                  {statusConfig[walletData.status]?.label}
                </Tag>
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Usage Limits" className="h-full">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <Text>Daily Usage</Text>
                  <Text>{dailyUsagePercentage}%</Text>
                </div>
                <Progress percent={dailyUsagePercentage} status={dailyUsagePercentage > 80 ? 'exception' : 'normal'} />
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>₹{walletData.spending.daily.amount.toLocaleString()}</span>
                  <span>₹{walletData.settings.dailyLimit.toLocaleString()}</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <Text>Monthly Usage</Text>
                  <Text>{monthlyUsagePercentage}%</Text>
                </div>
                <Progress
                  percent={monthlyUsagePercentage}
                  status={monthlyUsagePercentage > 80 ? 'exception' : 'normal'}
                />
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>₹{walletData.spending.monthly.amount.toLocaleString()}</span>
                  <span>₹{walletData.settings.monthlyLimit.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Transactions */}
      <Card>
        <Tabs defaultActiveKey="transactions">
          <TabPane tab="Recent Transactions" key="transactions">
            <Table
              columns={transactionColumns}
              dataSource={transactions}
              rowKey="_id"
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} transactions`,
              }}
              size="small"
            />
          </TabPane>
          <TabPane tab="Activity Timeline" key="timeline">
            <Timeline
              items={[
                {
                  color: 'green',
                  children: (
                    <div>
                      <Text strong>Payment Received</Text>
                      <div className="text-green-600">+₹2,500.00</div>
                      <Text type="secondary">Aug 10, 2025 2:30 PM</Text>
                    </div>
                  ),
                },
                {
                  color: 'red',
                  children: (
                    <div>
                      <Text strong>Service Fee Deducted</Text>
                      <div className="text-red-600">-₹500.00</div>
                      <Text type="secondary">Aug 10, 2025 12:15 PM</Text>
                    </div>
                  ),
                },
                {
                  color: 'orange',
                  children: (
                    <div>
                      <Text strong>Bank Transfer Initiated</Text>
                      <div className="text-orange-600">₹1,000.00 (Pending)</div>
                      <Text type="secondary">Aug 10, 2025 10:00 AM</Text>
                    </div>
                  ),
                },
                {
                  color: 'blue',
                  children: (
                    <div>
                      <Text strong>Wallet Top-up</Text>
                      <div className="text-green-600">+₹5,000.00</div>
                      <Text type="secondary">Aug 9, 2025 4:45 PM</Text>
                    </div>
                  ),
                },
                {
                  color: 'orange',
                  children: (
                    <div>
                      <Text strong>Amount Frozen</Text>
                      <div className="text-orange-600">₹1,250.00 frozen</div>
                      <Text type="secondary">Aug 9, 2025 11:20 AM</Text>
                    </div>
                  ),
                },
              ]}
            />
          </TabPane>
        </Tabs>
      </Card>

      {/* Edit Limits Modal */}
      <Modal
        title="Edit Wallet Limits"
        open={editLimitsVisible}
        onCancel={() => setEditLimitsVisible(false)}
        footer={null}
        width={500}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleEditLimits}
          initialValues={{
            dailyLimit: walletData.settings.dailyLimit,
            monthlyLimit: walletData.settings.monthlyLimit,
            autoFreeze: walletData.settings.autoFreeze,
          }}
        >
          <Form.Item
            label="Daily Limit"
            name="dailyLimit"
            rules={[{ required: true, message: 'Please enter daily limit' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              formatter={(value) => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => value.replace(/₹\s?|(,*)/g, '')}
              min={0}
            />
          </Form.Item>
          <Form.Item
            label="Monthly Limit"
            name="monthlyLimit"
            rules={[{ required: true, message: 'Please enter monthly limit' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              formatter={(value) => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => value.replace(/₹\s?|(,*)/g, '')}
              min={0}
            />
          </Form.Item>
          <Form.Item label="Auto Freeze" name="autoFreeze" valuePropName="checked">
            <Select>
              <Select.Option value={true}>Enabled</Select.Option>
              <Select.Option value={false}>Disabled</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item className="mb-0">
            <Space className="w-full justify-end">
              <Button onClick={() => setEditLimitsVisible(false)}>Cancel</Button>
              <Button type="primary" htmlType="submit">
                Update Limits
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Adjust Balance Modal */}
      <Modal
        title="Adjust Wallet Balance"
        open={adjustBalanceVisible}
        onCancel={() => setAdjustBalanceVisible(false)}
        footer={null}
        width={500}
      >
        <Alert
          message="Balance Adjustment"
          description="This action will directly modify the wallet balance. Please ensure you have proper authorization."
          type="warning"
          showIcon
          className="mb-4"
        />
        <Form layout="vertical" onFinish={handleAdjustBalance}>
          <Form.Item
            label="Adjustment Type"
            name="type"
            rules={[{ required: true, message: 'Please select adjustment type' }]}
          >
            <Select placeholder="Select adjustment type">
              <Select.Option value="credit">Add Money (Credit)</Select.Option>
              <Select.Option value="debit">Deduct Money (Debit)</Select.Option>
              <Select.Option value="freeze">Freeze Amount</Select.Option>
              <Select.Option value="unfreeze">Unfreeze Amount</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="Amount" name="amount" rules={[{ required: true, message: 'Please enter amount' }]}>
            <InputNumber
              style={{ width: '100%' }}
              formatter={(value) => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => value.replace(/₹\s?|(,*)/g, '')}
              min={0}
              max={walletData.balance}
            />
          </Form.Item>
          <Form.Item label="Reason" name="reason" rules={[{ required: true, message: 'Please provide reason' }]}>
            <Input.TextArea rows={3} placeholder="Enter reason for balance adjustment..." />
          </Form.Item>
          <Form.Item className="mb-0">
            <Space className="w-full justify-end">
              <Button onClick={() => setAdjustBalanceVisible(false)}>Cancel</Button>
              <Button type="primary" htmlType="submit">
                Adjust Balance
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default WalletDetails;
