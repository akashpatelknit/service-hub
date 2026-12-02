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
  Spin,
  message,
} from 'antd';
import {
  UserOutlined,
  ShopOutlined,
  CrownOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  LockOutlined,
  ExclamationCircleOutlined,
  CheckCircleOutlined,
  StopOutlined,
  UnlockOutlined,
} from '@ant-design/icons';
import { useParams } from 'react-router-dom';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';
import BackButton from '@/components/common/BackButton';
import { useMutate } from '@/hooks/useMutate';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

const WalletDetails = ({ walletId = '1' }) => {
  const params = useParams();
  const [editLimitsVisible, setEditLimitsVisible] = useState(false);
  const [adjustBalanceVisible, setAdjustBalanceVisible] = useState(false);
  const [form] = Form.useForm();

  const { data: walletData, isLoading, refetch } = useDataFetch(ENDPOINTS.WALLETS.WALLET_BY_ID(params.id));

  const { mutateAsync } = useMutate('POST', {
    onSuccess: () => {
      refetch();
      message.success('Wallet frozen successfully!');
    },
  });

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

  // Early return if loading or no data
  if (isLoading || !walletData) {
    return (
      <div className="flex justify-center items-center h-96">
        <Spin size="large" tip="Loading wallet details..." />
      </div>
    );
  }

  const availableBalance = walletData.balance - walletData.frozenBalance;
  const dailyUsagePercentage = ((walletData.spending.daily.amount / walletData.settings.dailyLimit) * 100).toFixed(1);
  const monthlyUsagePercentage = (
    (walletData.spending.monthly.amount / walletData.settings.monthlyLimit) *
    100
  ).toFixed(1);

  const transactionColumns = [
    {
      title: 'Transaction ID',
      dataIndex: '_id',
      key: '_id',
      width: 180,
      render: (id) => (
        <Text code className="text-xs">
          {id}
        </Text>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      width: 120,
      render: (amount) => (
        <Text strong className="text-green-600">
          ₹{amount.toLocaleString()}
        </Text>
      ),
    },
    {
      title: 'Transaction Type',
      dataIndex: 'transactionType',
      key: 'transactionType',
      width: 120,
      render: (transactionType) => (
        <Text>
          {transactionType === 'credit' ? (
            <span className="flex items-center gap-1">
              <ArrowUpOutlined /> Credit
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <ArrowDownOutlined /> Debit
            </span>
          )}
        </Text>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => (
        <Tag color={status === 'success' ? 'green' : status === 'pending' ? 'orange' : 'red'}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </Tag>
      ),
    },
    {
      title: 'Date',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180,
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
    let freezeAmount = '';

    Modal.confirm({
      title: 'Freeze Wallet Amount',
      content: (
        <div className="py-4">
          <p className="mb-4 text-gray-600">
            Enter the amount you want to freeze. This will suspend transactions up to this amount.
          </p>
          <Form.Item label="" required className="mb-0">
            <Input
              type="number"
              prefix="₹"
              placeholder="Enter amount to freeze"
              min={0}
              onChange={(e) => {
                freezeAmount = e.target.value;
              }}
              onPressEnter={(e) => {
                e.preventDefault();
              }}
              autoFocus
            />
          </Form.Item>
        </div>
      ),
      okText: 'Freeze Wallet',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        if (!freezeAmount || parseFloat(freezeAmount) <= 0) {
          message.error('Please enter a valid amount to freeze.');
          return Promise.reject();
        }

        await mutateAsync({
          endpoint: ENDPOINTS.WALLETS.FREEZE_AMOUNT(walletId),
          data: {
            userId: walletData.userId._id,
            userType: walletData.userType,
            amount: parseFloat(freezeAmount),
            reason: 'Freeze amount',
          },
        });

        return Promise.resolve();
      },
      styles: {
        header: { padding: 16 },
        body: { padding: 16 },
      },
      centered: true,
      width: 480,
    });
  };

  const handleReleaseWalletAmount = () => {
    let releaseAmount = '';

    Modal.confirm({
      title: 'Release Frozen Amount',
      content: (
        <div className="py-4">
          <p className="mb-4 text-gray-600">
            Enter the amount you want to release from the frozen balance back to the wallet.
          </p>
          <Form.Item label="" required className="mb-0">
            <Input
              type="number"
              prefix="₹"
              placeholder="Enter amount to release"
              min={0}
              onChange={(e) => {
                releaseAmount = e.target.value;
              }}
              onPressEnter={(e) => {
                e.preventDefault();
              }}
              autoFocus
            />
          </Form.Item>
        </div>
      ),
      okText: 'Release Amount',
      okType: 'primary',
      cancelText: 'Cancel',
      onOk: async () => {
        if (!releaseAmount || parseFloat(releaseAmount) <= 0) {
          message.error('Please enter a valid amount to release.');
          return Promise.reject();
        }

        await mutateAsync({
          endpoint: ENDPOINTS.WALLETS.RELEASE_AMOUNT(walletId),
          data: {
            userId: walletData.userId._id,
            userType: walletData.userType,
            amount: parseFloat(releaseAmount),
            reason: 'Release frozen amount',
          },
        });

        return Promise.resolve();
      },
      styles: {
        header: { padding: 16 },
        body: { padding: 16 },
      },
      centered: true,
      width: 480,
    });
  };

  // Get user display name and email
  const userName = walletData.userId?.name || walletData.userId?.email?.split('@')[0] || 'Unknown User';
  const userEmail = walletData.userId?.email || 'N/A';

  return (
    <div className="space-y-4">
      {/* Header */}
      <BackButton />
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar
              size={64}
              icon={userTypeConfig[walletData.userType]?.icon}
              style={{ backgroundColor: userTypeConfig[walletData.userType]?.color }}
              src={walletData?.userId?.selfieImage}
            />
            <div>
              <Title level={3} className="!mb-1">
                {userName}
              </Title>
              <Text type="secondary" className="text-lg">
                {userEmail}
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
            {/* <Button icon={<EditOutlined />} onClick={() => setEditLimitsVisible(true)}>
              Edit Limits
            </Button>
            <Button icon={<DollarOutlined />} onClick={() => setAdjustBalanceVisible(true)}>
              Adjust Balance
            </Button> */}
            <Button danger icon={<LockOutlined />} onClick={handleFreezeWallet}>
              Freeze Wallet
            </Button>
            <Button danger icon={<UnlockOutlined />} onClick={handleReleaseWalletAmount}>
              Release Frozen Amount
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
              title="Pending Amount"
              value={walletData.pendingBalance}
              prefix="₹"
              precision={2}
              valueStyle={{ color: '#fa8c16', fontSize: '24px' }}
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
              <Descriptions.Item label="User ID">{walletData.userId?._id || walletData.userId?.id}</Descriptions.Item>
              <Descriptions.Item label="User Email">{userEmail}</Descriptions.Item>
              <Descriptions.Item label="Created">
                {new Date(walletData.createdAt).toLocaleDateString()}
              </Descriptions.Item>
              <Descriptions.Item label="Last Updated">
                {new Date(walletData.updatedAt).toLocaleDateString()}
              </Descriptions.Item>
              <Descriptions.Item label="Auto Freeze">
                <Badge
                  status={walletData.settings?.autoFreeze ? 'success' : 'default'}
                  text={walletData.settings?.autoFreeze ? 'Enabled' : 'Disabled'}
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
                <Progress
                  percent={parseFloat(dailyUsagePercentage)}
                  status={dailyUsagePercentage > 80 ? 'exception' : 'normal'}
                />
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>₹{walletData.spending?.daily?.amount?.toLocaleString() || 0}</span>
                  <span>₹{walletData.settings?.dailyLimit?.toLocaleString() || 0}</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <Text>Monthly Usage</Text>
                  <Text>{monthlyUsagePercentage}%</Text>
                </div>
                <Progress
                  percent={parseFloat(monthlyUsagePercentage)}
                  status={monthlyUsagePercentage > 80 ? 'exception' : 'normal'}
                />
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>₹{walletData.spending?.monthly?.amount?.toLocaleString() || 0}</span>
                  <span>₹{walletData.settings?.monthlyLimit?.toLocaleString() || 0}</span>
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
              dataSource={walletData.recentTransactions || []}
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
              items={(walletData.recentTransactions || []).map((transaction) => ({
                color: transaction.status === 'success' ? 'green' : 'orange',
                children: (
                  <div>
                    <Text strong>Transaction</Text>
                    <div className={transaction.status === 'success' ? 'text-green-600' : 'text-orange-600'}>
                      ₹{transaction.amount.toLocaleString()}
                    </div>
                    <Text type="secondary">
                      {new Date(transaction.createdAt).toLocaleDateString()}{' '}
                      {new Date(transaction.createdAt).toLocaleTimeString()}
                    </Text>
                  </div>
                ),
              }))}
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
        styles={{
          header: { padding: 16 },
          body: { padding: 16 },
        }}
        centered={true}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleEditLimits}
          initialValues={{
            dailyLimit: walletData.settings?.dailyLimit,
            monthlyLimit: walletData.settings?.monthlyLimit,
            autoFreeze: walletData.settings?.autoFreeze,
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
        styles={{
          header: { padding: 16 },
          body: { padding: 16 },
        }}
        centered={true}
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
