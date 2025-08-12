import React, { useState } from 'react';
import {
  Card,
  Typography,
  Tag,
  Button,
  Space,
  Divider,
  Tooltip,
  Progress,
  Badge,
  Modal,
  Timeline,
  Descriptions,
  Avatar,
  Dropdown,
  message,
} from 'antd';
import {
  BankOutlined,
  CopyOutlined,
  EditOutlined,
  MoreOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
  StarOutlined,
  StarFilled,
  SafetyOutlined,
  TransactionOutlined,
  EnvironmentOutlined,
  UserOutlined,
  CalendarOutlined,
  DollarOutlined,
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const BankAccountDetails1 = ({ bankAccount, onEdit, onSetPrimary, onVerify, onDeactivate }) => {
  const [showAccountNumber, setShowAccountNumber] = useState(false);
  const [auditLogVisible, setAuditLogVisible] = useState(false);
  const [documentsVisible, setDocumentsVisible] = useState(false);

  bankAccount = {
    _id: '64f1a2b3c4d5e6f7a8b9c0d1',
    accountHolderName: 'Rajesh Kumar Sharma',
    accountNumber: '1234567890123456',
    encryptedAccountNumber: 'a1b2c3d4e5f6:7890abcdef1234567890abcdef123456',
    ifscCode: 'HDFC0001234',
    bankName: 'HDFC Bank',
    branchName: 'Connaught Place Branch',
    branchAddress: 'CP-1, Connaught Place, New Delhi, Delhi 110001',
    accountType: 'savings',
    userType: 'User',
    userId: '64f1a2b3c4d5e6f7a8b9c0e1',
    isActive: true,
    isPrimary: true,
    isDeleted: false,
    isVerified: true,
    verification: {
      status: 'verified',
      method: 'penny_drop',
      verifiedAt: new Date('2024-03-15T10:30:00Z'),
      verifiedBy: '64f1a2b3c4d5e6f7a8b9c0f1',
      pennyDrop: {
        amount: 1,
        referenceId: 'PD2024031501',
        transactionId: 'TXN123456789',
        status: 'success',
        attempts: 1,
        lastAttemptAt: new Date('2024-03-15T10:25:00Z'),
      },
      documents: [
        {
          type: 'bank_statement',
          fileUrl: 'https://example.com/docs/bank_statement_001.pdf',
          uploadedAt: new Date('2024-03-14T15:20:00Z'),
          status: 'approved',
        },
      ],
    },
    usage: {
      totalTransfers: 45,
      totalAmount: 285000,
      lastUsedAt: new Date('2024-08-08T14:22:00Z'),
      failedTransfers: 2,
      lastFailedAt: new Date('2024-07-25T11:15:00Z'),
    },
    limits: {
      dailyLimit: 50000,
      monthlyLimit: 1000000,
      minimumTransfer: 1,
      maximumTransfer: 200000,
    },
    metadata: {
      addedBy: '64f1a2b3c4d5e6f7a8b9c0e1',
      source: 'web',
      notes: 'Primary savings account for salary credits',
      tags: ['salary', 'primary', 'verified'],
    },
    auditLog: [
      {
        action: 'created',
        performedBy: '64f1a2b3c4d5e6f7a8b9c0e1',
        performedAt: new Date('2024-03-10T09:00:00Z'),
        changes: { status: 'Account created' },
        ipAddress: '192.168.1.100',
        reason: 'New account registration',
      },
      {
        action: 'verified',
        performedBy: '64f1a2b3c4d5e6f7a8b9c0f1',
        performedAt: new Date('2024-03-15T10:30:00Z'),
        changes: { verification: 'Account verified via penny drop' },
        ipAddress: '10.0.0.5',
        reason: 'Penny drop verification successful',
      },
    ],
    createdAt: new Date('2024-03-10T09:00:00Z'),
    updatedAt: new Date('2024-08-08T14:22:00Z'),
    __v: 0,
    // Virtual fields
    maskedAccountNumber: 'XXXX3456',
  };

  // Helper function to get verification status color and icon
  const getVerificationStatus = (status) => {
    const statusMap = {
      pending: { color: 'orange', icon: <ClockCircleOutlined />, text: 'Pending' },
      in_progress: { color: 'blue', icon: <ClockCircleOutlined />, text: 'In Progress' },
      verified: { color: 'green', icon: <CheckCircleOutlined />, text: 'Verified' },
      rejected: { color: 'red', icon: <ExclamationCircleOutlined />, text: 'Rejected' },
    };
    return statusMap[status] || statusMap.pending;
  };

  // Helper function to copy text to clipboard
  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    message.success(`${label} copied to clipboard!`);
  };

  // Helper function to format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount || 0);
  };

  // Helper function to format date
  const formatDate = (date) => {
    return date
      ? new Date(date).toLocaleDateString('en-IN', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      : 'N/A';
  };

  // Dropdown menu items
  const menuItems = [
    {
      key: 'edit',
      icon: <EditOutlined />,
      label: 'Edit Account',
      onClick: () => onEdit(bankAccount),
    },
    {
      key: 'setPrimary',
      icon: bankAccount.isPrimary ? <StarFilled /> : <StarOutlined />,
      label: bankAccount.isPrimary ? 'Primary Account' : 'Set as Primary',
      disabled: bankAccount.isPrimary,
      onClick: () => onSetPrimary(bankAccount._id),
    },
    {
      key: 'divider1',
      type: 'divider',
    },
    {
      key: 'verify',
      icon: <SafetyOutlined />,
      label: 'Verify Account',
      disabled: bankAccount.verification.status === 'verified',
      onClick: () => onVerify(bankAccount._id),
    },
    {
      key: 'deactivate',
      icon: <ExclamationCircleOutlined />,
      label: 'Deactivate',
      danger: true,
      onClick: () => onDeactivate(bankAccount._id),
    },
  ];

  const verificationStatus = getVerificationStatus(bankAccount.verification.status);

  return (
    <div className="w-full mx-auto p-4">
      <Card
        className={`shadow-lg border-l-4 ${
          bankAccount.isPrimary ? 'border-l-yellow-400 bg-gradient-to-r from-yellow-50 to-white' : 'border-l-blue-400'
        } ${!bankAccount.isActive ? 'opacity-60' : ''}`}
        title={
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Avatar icon={<BankOutlined />} className="bg-blue-500" size="large" />
              <div>
                <Title level={4} className="mb-0 text-gray-800">
                  {bankAccount.bankName}
                </Title>
                <Text type="secondary" className="text-sm">
                  {bankAccount.branchName}
                </Text>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {bankAccount.isPrimary && (
                <Badge.Ribbon text="Primary" color="gold">
                  <div></div>
                </Badge.Ribbon>
              )}
              <Tag icon={verificationStatus.icon} color={verificationStatus.color} className="px-3 py-1">
                {verificationStatus.text}
              </Tag>
              <Dropdown menu={{ items: menuItems }} trigger={['click']}>
                <Button type="text" icon={<MoreOutlined />} className="hover:bg-gray-100" />
              </Dropdown>
            </div>
          </div>
        }
      >
        {/* Account Holder Information */}
        <div className="mb-6">
          <div className="flex items-center mb-3">
            <UserOutlined className="text-blue-500 mr-2" />
            <Title level={5} className="mb-0">
              Account Holder Details
            </Title>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <Descriptions column={2} size="small">
              <Descriptions.Item label="Account Holder">
                <Text strong className="text-gray-800">
                  {bankAccount.accountHolderName}
                </Text>
              </Descriptions.Item>
              <Descriptions.Item label="Account Type">
                <Tag color="blue" className="capitalize">
                  {bankAccount.accountType}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="User Type">
                <Tag color="purple">{bankAccount.userType}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Status">
                <Tag color={bankAccount.isActive ? 'green' : 'red'}>{bankAccount.isActive ? 'Active' : 'Inactive'}</Tag>
              </Descriptions.Item>
            </Descriptions>
          </div>
        </div>

        {/* Bank Account Information */}
        <div className="mb-6">
          <div className="flex items-center mb-3">
            <BankOutlined className="text-green-500 mr-2" />
            <Title level={5} className="mb-0">
              Bank Account Information
            </Title>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card size="small" className="bg-blue-50 border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <Text type="secondary" className="text-xs">
                    Account Number
                  </Text>
                  <div className="flex items-center space-x-2 mt-1">
                    <Text strong className="text-lg font-mono">
                      {showAccountNumber
                        ? bankAccount.accountNumber
                        : bankAccount.maskedAccountNumber || `XXXX${bankAccount.accountNumber?.slice(-4) || 'XXXX'}`}
                    </Text>
                    <Button
                      type="text"
                      size="small"
                      icon={showAccountNumber ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                      onClick={() => setShowAccountNumber(!showAccountNumber)}
                      className="text-blue-500"
                    />
                    <Button
                      type="text"
                      size="small"
                      icon={<CopyOutlined />}
                      onClick={() => copyToClipboard(bankAccount.accountNumber, 'Account Number')}
                      className="text-blue-500"
                    />
                  </div>
                </div>
              </div>
            </Card>

            <Card size="small" className="bg-green-50 border-green-200">
              <div>
                <Text type="secondary" className="text-xs">
                  IFSC Code
                </Text>
                <div className="flex items-center space-x-2 mt-1">
                  <Text strong className="text-lg font-mono">
                    {bankAccount.ifscCode}
                  </Text>
                  <Button
                    type="text"
                    size="small"
                    icon={<CopyOutlined />}
                    onClick={() => copyToClipboard(bankAccount.ifscCode, 'IFSC Code')}
                    className="text-green-500"
                  />
                </div>
              </div>
            </Card>
          </div>

          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center mb-2">
              <EnvironmentOutlined className="text-orange-500 mr-2" />
              <Text strong>Branch Details</Text>
            </div>
            <Descriptions column={1} size="small">
              <Descriptions.Item label="Branch Address">
                {bankAccount.branchAddress || 'Not provided'}
              </Descriptions.Item>
            </Descriptions>
          </div>
        </div>

        {/* Transfer Limits */}
        <div className="mb-6">
          <div className="flex items-center mb-3">
            <DollarOutlined className="text-purple-500 mr-2" />
            <Title level={5} className="mb-0">
              Transfer Limits
            </Title>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Daily Limit', value: bankAccount.limits?.dailyLimit, color: 'blue' },
              { label: 'Monthly Limit', value: bankAccount.limits?.monthlyLimit, color: 'green' },
              { label: 'Min Transfer', value: bankAccount.limits?.minimumTransfer, color: 'orange' },
              { label: 'Max Transfer', value: bankAccount.limits?.maximumTransfer, color: 'red' },
            ].map((limit, index) => (
              <Card key={index} size="small" className="text-center">
                <Text type="secondary" className="text-xs">
                  {limit.label}
                </Text>
                <div className="mt-1">
                  <Text strong className={`text-${limit.color}-600`}>
                    {formatCurrency(limit.value)}
                  </Text>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Usage Statistics */}
        <div className="mb-6">
          <div className="flex items-center mb-3">
            <TransactionOutlined className="text-indigo-500 mr-2" />
            <Title level={5} className="mb-0">
              Usage Statistics
            </Title>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card size="small" className="bg-indigo-50 border-indigo-200">
              <div className="text-center">
                <Title level={3} className="mb-1 text-indigo-600">
                  {bankAccount.usage?.totalTransfers || 0}
                </Title>
                <Text type="secondary">Total Transfers</Text>
              </div>
            </Card>
            <Card size="small" className="bg-green-50 border-green-200">
              <div className="text-center">
                <Title level={3} className="mb-1 text-green-600">
                  {formatCurrency(bankAccount.usage?.totalAmount)}
                </Title>
                <Text type="secondary">Total Amount</Text>
              </div>
            </Card>
            <Card size="small" className="bg-red-50 border-red-200">
              <div className="text-center">
                <Title level={3} className="mb-1 text-red-600">
                  {bankAccount.usage?.failedTransfers || 0}
                </Title>
                <Text type="secondary">Failed Transfers</Text>
              </div>
            </Card>
          </div>
          {bankAccount.usage?.lastUsedAt && (
            <div className="mt-3 text-center">
              <Text type="secondary">
                <CalendarOutlined className="mr-1" />
                Last used: {formatDate(bankAccount.usage.lastUsedAt)}
              </Text>
            </div>
          )}
        </div>

        {/* Verification Details */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <SafetyOutlined className="text-red-500 mr-2" />
              <Title level={5} className="mb-0">
                Verification Details
              </Title>
            </div>
            {bankAccount.verification?.documents?.length > 0 && (
              <Button size="small" onClick={() => setDocumentsVisible(true)} className="text-blue-500">
                View Documents
              </Button>
            )}
          </div>
          <Card size="small" className="bg-yellow-50 border-yellow-200">
            <Descriptions column={2} size="small">
              <Descriptions.Item label="Verification Method">
                <Tag color="cyan" className="capitalize">
                  {bankAccount.verification?.method || 'Not specified'}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Verified At">
                {formatDate(bankAccount.verification?.verifiedAt)}
              </Descriptions.Item>
              {bankAccount.verification?.rejectionReason && (
                <Descriptions.Item label="Rejection Reason" span={2}>
                  <Text type="danger">{bankAccount.verification.rejectionReason}</Text>
                </Descriptions.Item>
              )}
            </Descriptions>

            {/* Penny Drop Status */}
            {bankAccount.verification?.pennyDrop && (
              <div className="mt-4 p-3 bg-white rounded border">
                <Title level={6} className="mb-2">
                  Penny Drop Verification
                </Title>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                  <div>
                    <Text type="secondary">Amount:</Text>
                    <div>{formatCurrency(bankAccount.verification.pennyDrop.amount)}</div>
                  </div>
                  <div>
                    <Text type="secondary">Reference ID:</Text>
                    <div className="font-mono text-xs">{bankAccount.verification.pennyDrop.referenceId || 'N/A'}</div>
                  </div>
                  <div>
                    <Text type="secondary">Status:</Text>
                    <div>
                      <Tag
                        color={
                          bankAccount.verification.pennyDrop.status === 'success'
                            ? 'green'
                            : bankAccount.verification.pennyDrop.status === 'failed'
                              ? 'red'
                              : 'orange'
                        }
                        size="small"
                      >
                        {bankAccount.verification.pennyDrop.status}
                      </Tag>
                    </div>
                  </div>
                  <div>
                    <Text type="secondary">Attempts:</Text>
                    <div>{bankAccount.verification.pennyDrop.attempts || 0}</div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-4 border-t">
          <Space>
            <Button onClick={() => setAuditLogVisible(true)} className="text-gray-600">
              View Audit Log
            </Button>
          </Space>
          <Space>
            <Button type="primary" icon={<EditOutlined />} onClick={() => onEdit(bankAccount)}>
              Edit Account
            </Button>
            {!bankAccount.isPrimary && (
              <Button
                icon={<StarOutlined />}
                onClick={() => onSetPrimary(bankAccount._id)}
                className="border-yellow-400 text-yellow-600 hover:bg-yellow-50"
              >
                Set as Primary
              </Button>
            )}
          </Space>
        </div>
      </Card>

      {/* Audit Log Modal */}
      <Modal
        title="Audit Log"
        open={auditLogVisible}
        onCancel={() => setAuditLogVisible(false)}
        footer={null}
        width={800}
      >
        <Timeline>
          {bankAccount.auditLog?.map((log, index) => (
            <Timeline.Item
              key={index}
              color={
                log.action === 'created'
                  ? 'green'
                  : log.action === 'verified'
                    ? 'blue'
                    : log.action === 'rejected'
                      ? 'red'
                      : 'gray'
              }
            >
              <div>
                <Text strong className="capitalize">
                  {log.action}
                </Text>
                <div className="text-xs text-gray-500 mt-1">{formatDate(log.performedAt)}</div>
                {log.reason && (
                  <div className="text-sm mt-1">
                    <Text type="secondary">Reason: {log.reason}</Text>
                  </div>
                )}
                {log.changes && typeof log.changes === 'object' && (
                  <div className="text-sm mt-1">
                    <Text type="secondary">Changes: {JSON.stringify(log.changes, null, 2)}</Text>
                  </div>
                )}
              </div>
            </Timeline.Item>
          ))}
        </Timeline>
      </Modal>

      {/* Documents Modal */}
      <Modal
        title="Verification Documents"
        open={documentsVisible}
        onCancel={() => setDocumentsVisible(false)}
        footer={null}
        width={600}
      >
        <div className="space-y-4">
          {bankAccount.verification?.documents?.map((doc, index) => (
            <Card key={index} size="small">
              <div className="flex justify-between items-center">
                <div>
                  <Text strong className="capitalize">
                    {doc.type?.replace('_', ' ')}
                  </Text>
                  <div className="text-xs text-gray-500">Uploaded: {formatDate(doc.uploadedAt)}</div>
                </div>
                <div className="flex items-center space-x-2">
                  <Tag color={doc.status === 'approved' ? 'green' : doc.status === 'rejected' ? 'red' : 'orange'}>
                    {doc.status}
                  </Tag>
                  {doc.fileUrl && (
                    <Button size="small" type="link">
                      View
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Modal>
    </div>
  );
};

export default BankAccountDetails1;
