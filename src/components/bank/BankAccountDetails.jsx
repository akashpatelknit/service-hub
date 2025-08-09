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
  Steps,
  Alert,
  Modal,
  Form,
  Input,
  Select,
  Tabs,
  Timeline,
  Badge,
  Progress,
  Upload,
  InputNumber,
} from 'antd';
import {
  BankOutlined,
  UserOutlined,
  ShopOutlined,
  CrownOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  StarOutlined,
  EditOutlined,
  SafetyOutlined,
  FileTextOutlined,
  UploadOutlined,
  DollarOutlined,
  HistoryOutlined,
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  CopyOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { TabPane } = Tabs;
const { Step } = Steps;

const BankAccountDetails = ({ accountId = '1' }) => {
  const [loading, setLoading] = useState(false);
  const [verificationModalVisible, setVerificationModalVisible] = useState(false);
  const [editLimitsVisible, setEditLimitsVisible] = useState(false);
  const [showAccountNumber, setShowAccountNumber] = useState(false);
  const [form] = Form.useForm();

  // Mock bank account data
  const accountData = {
    _id: '1',
    userId: {
      _id: 'user1',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      phoneNumber: '+1234567890',
    },
    userType: 'User',
    accountHolderName: 'John Doe',
    accountNumber: '1234567890123456',
    maskedAccountNumber: 'XXXX3456',
    ifscCode: 'HDFC0001234',
    bankName: 'HDFC Bank',
    branchName: 'Main Branch Mumbai',
    branchAddress: '123 Main Street, Mumbai, Maharashtra 400001',
    accountType: 'savings',
    isActive: true,
    isPrimary: true,
    isVerified: true,
    verification: {
      status: 'verified',
      method: 'penny_drop',
      verifiedAt: '2025-08-05T10:00:00Z',
      verifiedBy: 'admin123',
      pennyDrop: {
        amount: 1,
        referenceId: 'PD123456',
        transactionId: 'TXN789012',
        status: 'success',
        attempts: 1,
        lastAttemptAt: '2025-08-05T10:00:00Z',
      },
      documents: [
        {
          type: 'bank_statement',
          fileUrl: '/documents/bank_statement.pdf',
          uploadedAt: '2025-08-01T10:00:00Z',
          status: 'approved',
        },
      ],
    },
    usage: {
      totalTransfers: 25,
      totalAmount: 350000,
      lastUsedAt: '2025-08-10T15:30:00Z',
      failedTransfers: 2,
      lastFailedAt: '2025-08-08T12:00:00Z',
    },
    limits: {
      dailyLimit: 100000,
      monthlyLimit: 2000000,
      minimumTransfer: 1,
      maximumTransfer: 500000,
    },
    metadata: {
      addedBy: 'user1',
      source: 'web',
      notes: 'Primary account for salary deposits',
    },
    auditLog: [
      {
        action: 'verified',
        performedBy: 'admin123',
        performedAt: '2025-08-05T10:00:00Z',
        changes: { verification: 'Account verified via penny drop' },
        reason: 'Successful penny drop verification',
      },
      {
        action: 'created',
        performedBy: 'user1',
        performedAt: '2025-08-01T10:00:00Z',
        changes: { status: 'Account created' },
      },
    ],
    createdAt: '2025-08-01T10:00:00Z',
    updatedAt: '2025-08-10T15:30:00Z',
  };

  // Mock transfer history
  const transferHistory = [
    {
      _id: 'tf1',
      type: 'transfer_out',
      amount: 15000,
      status: 'completed',
      description: 'Vendor payment for Service #SV123',
      recipientBank: 'ICICI Bank',
      createdAt: '2025-08-10T14:30:00Z',
    },
    {
      _id: 'tf2',
      type: 'transfer_in',
      amount: 50000,
      status: 'completed',
      description: 'Salary credit from ABC Corp',
      senderBank: 'HDFC Bank',
      createdAt: '2025-08-09T09:15:00Z',
    },
    {
      _id: 'tf3',
      type: 'transfer_out',
      amount: 5000,
      status: 'failed',
      description: 'Payment failed - insufficient balance',
      recipientBank: 'SBI Bank',
      createdAt: '2025-08-08T16:45:00Z',
    },
  ];

  const userTypeConfig = {
    User: { color: 'blue', icon: <UserOutlined />, label: 'Customer' },
    Vendor: { color: 'purple', icon: <ShopOutlined />, label: 'Vendor' },
    Admin: { color: 'gold', icon: <CrownOutlined />, label: 'Admin' },
  };

  const verificationStatusConfig = {
    pending: { color: 'orange', label: 'Pending', icon: <ClockCircleOutlined /> },
    in_progress: { color: 'blue', label: 'In Progress', icon: <ExclamationCircleOutlined /> },
    verified: { color: 'green', label: 'Verified', icon: <CheckCircleOutlined /> },
    rejected: { color: 'red', label: 'Rejected', icon: <CloseCircleOutlined /> },
  };

  const accountTypeConfig = {
    savings: { color: 'blue', label: 'Savings Account' },
    current: { color: 'purple', label: 'Current Account' },
    salary: { color: 'green', label: 'Salary Account' },
    overdraft: { color: 'orange', label: 'Overdraft Account' },
    nri: { color: 'gold', label: 'NRI Account' },
  };

  const transferColumns = [
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      width: 120,
      render: (type) => (
        <Tag color={type === 'transfer_in' ? 'green' : 'blue'}>{type === 'transfer_in' ? 'Credit' : 'Debit'}</Tag>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      width: 120,
      render: (amount, record) => (
        <Text strong className={record.type === 'transfer_in' ? 'text-green-600' : 'text-blue-600'}>
          ₹{amount.toLocaleString()}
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
      title: 'Bank',
      key: 'bank',
      width: 150,
      render: (_, record) => <Text>{record.type === 'transfer_in' ? record.senderBank : record.recipientBank}</Text>,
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
      title: 'Date',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 150,
      render: (date) => (
        <div>
          <div className="text-sm">{new Date(date).toLocaleDateString()}</div>
          <div className="text-xs text-gray-500">{new Date(date).toLocaleTimeString()}</div>
        </div>
      ),
    },
  ];

  const getVerificationStep = () => {
    const status = accountData.verification.status;
    switch (status) {
      case 'pending':
        return 0;
      case 'in_progress':
        return 1;
      case 'verified':
        return 2;
      case 'rejected':
        return 0;
      default:
        return 0;
    }
  };

  const handleVerifyAccount = (values) => {
    console.log('Verify account:', values);
    setVerificationModalVisible(false);
  };

  const handleEditLimits = (values) => {
    console.log('Edit limits:', values);
    setEditLimitsVisible(false);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // You can add a message.success here
  };

  const successRate =
    accountData.usage.totalTransfers > 0
      ? (
          ((accountData.usage.totalTransfers - accountData.usage.failedTransfers) / accountData.usage.totalTransfers) *
          100
        ).toFixed(1)
      : 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar size={64} icon={<BankOutlined />} style={{ backgroundColor: '#1890ff' }} />
            <div>
              <Title level={3} className="!mb-1">
                {accountData.accountHolderName}
              </Title>
              <Text type="secondary" className="text-lg">
                {accountData.bankName} - {accountData.branchName}
              </Text>
              <div className="flex items-center gap-2 mt-2">
                <Tag color={userTypeConfig[accountData.userType]?.color}>
                  {userTypeConfig[accountData.userType]?.label}
                </Tag>
                <Tag
                  color={verificationStatusConfig[accountData.verification.status]?.color}
                  icon={verificationStatusConfig[accountData.verification.status]?.icon}
                >
                  {verificationStatusConfig[accountData.verification.status]?.label}
                </Tag>
                {accountData.isPrimary && (
                  <Tag color="gold" icon={<StarOutlined />}>
                    Primary
                  </Tag>
                )}
              </div>
            </div>
          </div>
          <Space>
            <Button icon={<EditOutlined />} onClick={() => setEditLimitsVisible(true)}>
              Edit Limits
            </Button>
            <Button
              icon={<SafetyOutlined />}
              onClick={() => setVerificationModalVisible(true)}
              disabled={accountData.verification.status === 'verified'}
            >
              Verify Account
            </Button>
            <Button
              danger={accountData.isActive}
              icon={accountData.isActive ? <CloseCircleOutlined /> : <CheckCircleOutlined />}
            >
              {accountData.isActive ? 'Deactivate' : 'Activate'}
            </Button>
          </Space>
        </div>
      </Card>

      {/* Statistics */}
      <Row gutter={16}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Total Transfers"
              value={accountData.usage.totalTransfers}
              suffix="transactions"
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Total Amount"
              value={accountData.usage.totalAmount}
              prefix="₹"
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Success Rate"
              value={successRate}
              suffix="%"
              valueStyle={{ color: successRate > 90 ? '#52c41a' : '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Daily Limit"
              value={accountData.limits.dailyLimit}
              prefix="₹"
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Account Information */}
      <Row gutter={16}>
        <Col xs={24} lg={16}>
          <Card title="Account Information">
            <Descriptions column={2} bordered size="small">
              <Descriptions.Item label="Account Holder">{accountData.accountHolderName}</Descriptions.Item>
              <Descriptions.Item label="Account Number">
                <div className="flex items-center gap-2">
                  <Text code>{showAccountNumber ? accountData.accountNumber : accountData.maskedAccountNumber}</Text>
                  <Button
                    type="text"
                    size="small"
                    icon={showAccountNumber ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                    onClick={() => setShowAccountNumber(!showAccountNumber)}
                  />
                  <Button
                    type="text"
                    size="small"
                    icon={<CopyOutlined />}
                    onClick={() => copyToClipboard(accountData.accountNumber)}
                  />
                </div>
              </Descriptions.Item>
              <Descriptions.Item label="IFSC Code">
                <div className="flex items-center gap-2">
                  <Text code>{accountData.ifscCode}</Text>
                  <Button
                    type="text"
                    size="small"
                    icon={<CopyOutlined />}
                    onClick={() => copyToClipboard(accountData.ifscCode)}
                  />
                </div>
              </Descriptions.Item>
              <Descriptions.Item label="Account Type">
                <Tag color={accountTypeConfig[accountData.accountType]?.color}>
                  {accountTypeConfig[accountData.accountType]?.label}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Bank Name">{accountData.bankName}</Descriptions.Item>
              <Descriptions.Item label="Branch">{accountData.branchName}</Descriptions.Item>
              <Descriptions.Item label="Branch Address" span={2}>
                <div className="flex items-start gap-1">
                  <EnvironmentOutlined className="text-gray-500 mt-1" />
                  {accountData.branchAddress}
                </div>
              </Descriptions.Item>
              <Descriptions.Item label="User Email">
                <div className="flex items-center gap-1">
                  <MailOutlined className="text-gray-500" />
                  {accountData.userId.email}
                </div>
              </Descriptions.Item>
              <Descriptions.Item label="User Phone">
                <div className="flex items-center gap-1">
                  <PhoneOutlined className="text-gray-500" />
                  {accountData.userId.phoneNumber}
                </div>
              </Descriptions.Item>
              <Descriptions.Item label="Created Date">
                {new Date(accountData.createdAt).toLocaleDateString()}
              </Descriptions.Item>
              <Descriptions.Item label="Last Updated">
                {new Date(accountData.updatedAt).toLocaleDateString()}
              </Descriptions.Item>
              <Descriptions.Item label="Status">
                <Badge
                  status={accountData.isActive ? 'success' : 'error'}
                  text={accountData.isActive ? 'Active' : 'Inactive'}
                />
              </Descriptions.Item>
              <Descriptions.Item label="Primary Account">
                <Badge
                  status={accountData.isPrimary ? 'success' : 'default'}
                  text={accountData.isPrimary ? 'Yes' : 'No'}
                />
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Transfer Limits" className="mb-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <Text>Daily Limit:</Text>
                <Text strong>₹{accountData.limits.dailyLimit.toLocaleString()}</Text>
              </div>
              <div className="flex justify-between">
                <Text>Monthly Limit:</Text>
                <Text strong>₹{accountData.limits.monthlyLimit.toLocaleString()}</Text>
              </div>
              <div className="flex justify-between">
                <Text>Min Transfer:</Text>
                <Text>₹{accountData.limits.minimumTransfer}</Text>
              </div>
              <div className="flex justify-between">
                <Text>Max Transfer:</Text>
                <Text>₹{accountData.limits.maximumTransfer.toLocaleString()}</Text>
              </div>
            </div>
          </Card>

          <Card title="Usage Statistics">
            <div className="space-y-3">
              <div className="flex justify-between">
                <Text>Success Rate:</Text>
                <div>
                  <Text strong className={successRate > 90 ? 'text-green-600' : 'text-orange-600'}>
                    {successRate}%
                  </Text>
                  <Progress
                    percent={successRate}
                    size="small"
                    status={successRate > 90 ? 'success' : 'normal'}
                    showInfo={false}
                    className="mt-1"
                  />
                </div>
              </div>
              <div className="flex justify-between">
                <Text>Failed Transfers:</Text>
                <Text className="text-red-600">{accountData.usage.failedTransfers}</Text>
              </div>
              <div className="flex justify-between">
                <Text>Last Used:</Text>
                <Text type="secondary">{new Date(accountData.usage.lastUsedAt).toLocaleDateString()}</Text>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Verification Status */}
      <Card title="Verification Details">
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Steps
              current={getVerificationStep()}
              status={accountData.verification.status === 'rejected' ? 'error' : 'process'}
            >
              <Step title="Document Upload" description="Upload bank documents" />
              <Step title="Verification" description="Penny drop or manual verification" />
              <Step title="Approved" description="Account verified successfully" />
            </Steps>

            {accountData.verification.status === 'verified' && (
              <Alert
                message="Account Verified"
                description={`Verified on ${new Date(accountData.verification.verifiedAt).toLocaleDateString()} via ${accountData.verification.method.replace('_', ' ')}`}
                type="success"
                showIcon
                className="mt-4"
              />
            )}

            {accountData.verification.status === 'rejected' && (
              <Alert
                message="Verification Rejected"
                description={accountData.verification.rejectionReason}
                type="error"
                showIcon
                className="mt-4"
              />
            )}
          </Col>
          <Col xs={24} md={12}>
            {accountData.verification.pennyDrop && (
              <Card size="small" title="Penny Drop Details">
                <Descriptions size="small" column={1}>
                  <Descriptions.Item label="Amount">₹{accountData.verification.pennyDrop.amount}</Descriptions.Item>
                  <Descriptions.Item label="Reference ID">
                    {accountData.verification.pennyDrop.referenceId}
                  </Descriptions.Item>
                  <Descriptions.Item label="Status">
                    <Tag color={accountData.verification.pennyDrop.status === 'success' ? 'green' : 'orange'}>
                      {accountData.verification.pennyDrop.status}
                    </Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="Attempts">{accountData.verification.pennyDrop.attempts}</Descriptions.Item>
                </Descriptions>
              </Card>
            )}
          </Col>
        </Row>
      </Card>

      {/* Transfer History and Audit Log */}
      <Card>
        <Tabs defaultActiveKey="transfers">
          <TabPane tab="Transfer History" key="transfers">
            <Table
              columns={transferColumns}
              dataSource={transferHistory}
              rowKey="_id"
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} transfers`,
              }}
              size="small"
            />
          </TabPane>
          <TabPane tab="Audit Log" key="audit">
            <Timeline>
              {accountData.auditLog.map((log, index) => (
                <Timeline.Item
                  key={index}
                  color={log.action === 'verified' ? 'green' : log.action === 'rejected' ? 'red' : 'blue'}
                >
                  <div>
                    <Text strong className="capitalize">
                      {log.action.replace('_', ' ')}
                    </Text>
                    <div className="text-sm text-gray-600 mt-1">
                      {typeof log.changes === 'object'
                        ? Object.entries(log.changes).map(([key, value]) => (
                            <div key={key}>
                              {key}: {value}
                            </div>
                          ))
                        : log.changes}
                    </div>
                    {log.reason && <div className="text-sm text-gray-500 mt-1">Reason: {log.reason}</div>}
                    <Text type="secondary" className="text-xs">
                      {new Date(log.performedAt).toLocaleString()}
                    </Text>
                  </div>
                </Timeline.Item>
              ))}
            </Timeline>
          </TabPane>
          <TabPane tab="Documents" key="documents">
            <div className="space-y-4">
              {accountData.verification.documents?.map((doc, index) => (
                <Card key={index} size="small">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileTextOutlined className="text-blue-500 text-lg" />
                      <div>
                        <Text strong className="capitalize">
                          {doc.type.replace('_', ' ')}
                        </Text>
                        <div className="text-sm text-gray-500">
                          Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Tag color={doc.status === 'approved' ? 'green' : doc.status === 'rejected' ? 'red' : 'orange'}>
                        {doc.status}
                      </Tag>
                      <Button size="small" icon={<EyeOutlined />}>
                        View
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}

              {accountData.verification.status === 'pending' && (
                <Upload.Dragger
                  name="documents"
                  multiple
                  action="/api/upload"
                  onChange={(info) => {
                    console.log('Upload:', info);
                  }}
                >
                  <p className="ant-upload-drag-icon">
                    <UploadOutlined />
                  </p>
                  <p className="ant-upload-text">Click or drag files to upload</p>
                  <p className="ant-upload-hint">Upload bank statement, passbook, or cancelled cheque</p>
                </Upload.Dragger>
              )}
            </div>
          </TabPane>
        </Tabs>
      </Card>

      {/* Verification Modal */}
      <Modal
        title="Verify Bank Account"
        open={verificationModalVisible}
        onCancel={() => setVerificationModalVisible(false)}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleVerifyAccount}
          initialValues={{
            method: 'penny_drop',
          }}
        >
          <Form.Item
            label="Verification Method"
            name="method"
            rules={[{ required: true, message: 'Please select verification method' }]}
          >
            <Select>
              <Select.Option value="penny_drop">Penny Drop</Select.Option>
              <Select.Option value="bank_statement">Bank Statement</Select.Option>
              <Select.Option value="manual">Manual Verification</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item label="Notes" name="notes">
            <Input.TextArea rows={3} placeholder="Add verification notes..." />
          </Form.Item>

          <Alert
            message="Verification Process"
            description="This will initiate the verification process for the bank account. Please ensure all details are correct."
            type="info"
            showIcon
            className="mb-4"
          />

          <Form.Item className="mb-0">
            <Space className="w-full justify-end">
              <Button onClick={() => setVerificationModalVisible(false)}>Cancel</Button>
              <Button type="primary" htmlType="submit">
                Start Verification
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Edit Limits Modal */}
      <Modal
        title="Edit Transfer Limits"
        open={editLimitsVisible}
        onCancel={() => setEditLimitsVisible(false)}
        footer={null}
        width={500}
      >
        <Form
          layout="vertical"
          onFinish={handleEditLimits}
          initialValues={{
            dailyLimit: accountData.limits.dailyLimit,
            monthlyLimit: accountData.limits.monthlyLimit,
            minimumTransfer: accountData.limits.minimumTransfer,
            maximumTransfer: accountData.limits.maximumTransfer,
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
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
            </Col>
            <Col span={12}>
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
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Minimum Transfer"
                name="minimumTransfer"
                rules={[{ required: true, message: 'Please enter minimum transfer' }]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  formatter={(value) => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={(value) => value.replace(/₹\s?|(,*)/g, '')}
                  min={1}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Maximum Transfer"
                name="maximumTransfer"
                rules={[{ required: true, message: 'Please enter maximum transfer' }]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  formatter={(value) => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={(value) => value.replace(/₹\s?|(,*)/g, '')}
                  min={0}
                />
              </Form.Item>
            </Col>
          </Row>

          <Alert
            message="Limit Changes"
            description="Changes to transfer limits will take effect immediately and will be logged in the audit trail."
            type="warning"
            showIcon
            className="mb-4"
          />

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
    </div>
  );
};

export default BankAccountDetails;
