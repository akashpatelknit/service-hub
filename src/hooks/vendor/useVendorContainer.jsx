import dayjs from 'dayjs';
import { Button, Tag, Tooltip, Typography, Badge, Avatar, Progress, Space, Dropdown, Menu } from 'antd';
import {
  EyeOutlined,
  CheckCircleOutlined,
  UserOutlined,
  FileTextOutlined,
  CalendarOutlined,
  MoreOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useApproveKYC } from '@/hooks/mutations/useKycMutations';

const { Text } = Typography;

const getCompletionPercentage = (kyc) => {
  let completed = 2;
  const total = 10;

  if (kyc.firstName && kyc.lastName) completed++;
  if (kyc.email) completed++;
  if (kyc.phoneNumber) completed++;
  if (kyc.dob) completed++;
  if (kyc.primaryDocument) completed++;
  if (kyc.selfieImage) completed++;
  if (kyc.isKYCPaymentVerified) completed++;
  if (kyc.kycStatus === 'approved') completed++;
  return Math.round((completed / total) * 100);
};
const getStatusColor = (status) => {
  const colors = {
    incomplete: 'default',
    pending: 'orange',
    approved: 'green',
    rejected: 'red',
    expired: 'volcano',
    under_review: 'purple',
  };
  return colors[status] || 'default';
};

export const useVendorContainer = () => {
  const navigate = useNavigate();
  const [selectedKyc, setSelectedKyc] = useState(null);
  const approveKycMutation = useApproveKYC();

  const columns = [
    {
      title: 'Vendor',
      key: 'vendor',
      width: 250,
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar size={40} className="border-2 border-gray-200" icon={<UserOutlined />} src={record?.selfieImage}>
              {record.vendor?.firstName?.[0]}
              {record.vendor?.lastName?.[0]}
            </Avatar>
            {record.isKYCVerified && (
              <CheckCircleOutlined
                className="absolute -bottom-1 -right-1 text-green-600 bg-white rounded-full"
                style={{ fontSize: '16px' }}
              />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Text
                className="text-[#1976D2] font-semibold cursor-pointer hover:underline truncate"
                onClick={() => navigate(`/kyc/${record._id}`)}
              >
                {record.vendor?.firstName} {record.vendor?.lastName}
              </Text>
            </div>
            <Text className="text-gray-600 text-sm block truncate">{record.vendor?.email}</Text>
            <Text className="text-gray-500 text-xs block">{record.phoneNumber}</Text>
          </div>
        </div>
      ),
    },
    {
      title: 'KYC Progress',
      key: 'progress',
      width: 200,
      render: (_, record) => {
        const percentage = getCompletionPercentage(record);
        return (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Text className="text-sm font-medium">Completion</Text>
              <Text className="text-sm">{percentage}%</Text>
            </div>
            <Progress
              percent={percentage}
              size="small"
              strokeColor={percentage === 100 ? '#52c41a' : '#1890ff'}
              showInfo={false}
            />
            <div className="flex items-center gap-2">
              <FileTextOutlined className="text-gray-500" size={12} />
              <Text className="text-xs text-gray-600">
                Documents: {record.primaryDocument ? '1' : '0'}
                {record.secondaryDocument ? '+1' : ''}
              </Text>
            </div>
          </div>
        );
      },
    },
    {
      title: 'Document',
      key: 'documents',
      width: 180,
      render: (_, record) => (
        <div className="space-y-2">
          {record.primaryDocument && (
            <Tooltip title={`Document: ${record.primaryDocument.number}`}>
              <Tag color="blue" className="mb-1">
                {record.primaryDocument.type?.toUpperCase()}
              </Tag>
            </Tooltip>
          )}
        </div>
      ),
    },
    {
      title: 'Payment',
      key: 'documents',
      width: 180,
      render: (_, record) => (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Tag color={record.isKYCPaymentVerified ? 'green' : 'red'} size="small">
              Payment {record.isKYCPaymentVerified ? 'Verified' : 'Pending'}
            </Tag>
          </div>

          {record.kycAmount && <Text className="text-xs text-gray-600 block">Amount: ₹{record.kycAmount}</Text>}
        </div>
      ),
    },
    {
      title: 'Status',
      key: 'status',
      width: 150,
      render: (_, record) => (
        <div className="space-y-2">
          <div className="flex items-center gap-1">
            <Tag color={getStatusColor(record.kycStatus)} className="mb-1">
              {record.kycStatus?.replace('_', ' ').toUpperCase()}
            </Tag>
          </div>

          {record.isManualReviewRequired && (
            <Badge status="warning" text={<Text className="text-xs">Manual Review</Text>} />
          )}
        </div>
      ),
    },
    {
      title: 'Timeline',
      key: 'timeline',
      width: 160,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <CalendarOutlined className="text-gray-500" size={12} />
            <Text className="text-sm">{dayjs(record.submittedAt).format('DD MMM YYYY')}</Text>
          </div>
          <Text className="text-xs text-gray-500 block">{dayjs(record.submittedAt).format('HH:mm')}</Text>

          {record.verifiedAt && (
            <div className="flex items-center gap-2">
              <CheckCircleOutlined className="text-green-600" size={12} />
              <Text className="text-xs text-green-600">Verified: {dayjs(record.verifiedAt).format('DD MMM')}</Text>
            </div>
          )}

          {record.reason && (
            <Tooltip title={record.reason}>
              <Text className="text-xs text-red-600 truncate block">Reason: {record.reason}</Text>
            </Tooltip>
          )}
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      render: (_, record) => (
        <Space direction="vertical" size="small" className="w-full">
          <Space size="small">
            <Tooltip title="View Details">
              <Button
                onClick={() => navigate(`/kyc/${record._id}`)}
                shape="square"
                size="small"
                icon={<EyeOutlined />}
              />
            </Tooltip>

            {record.kycStatus === 'pending' && (
              <Tooltip title="Quick Approve">
                <Button
                  shape="square"
                  size="small"
                  onClick={async () =>
                    await approveKycMutation.mutateAsync({
                      kycId: record?._id,
                      status: 'approved',
                    })
                  }
                  icon={<CheckCircleOutlined />}
                  className="text-green-600"
                />
              </Tooltip>
            )}

            <Dropdown
              overlay={
                <Menu>
                  {/* <Menu.Item key="view">View Full Profile</Menu.Item> */}

                  <Menu.Divider />
                  {/* {record.kycStatus === 'pending' && (
                    <>
                      <Menu.Item key="approve" className="text-green-600">
                        Approve KYC
                      </Menu.Item>
                      <Menu.Item key="reject" className="text-red-600">
                        Reject KYC
                      </Menu.Item>
                    </>
                  )} */}
                  {/* {record.kycStatus === 'approved' && (
                    <Menu.Item key="revoke" className="text-orange-600">
                      Revoke Approval
                    </Menu.Item>
                  )} */}
                </Menu>
              }
              trigger={['click']}
            >
              <Button size="small" shape="square" className="w-6 h-6">
                <MoreOutlined />
              </Button>
            </Dropdown>
          </Space>
        </Space>
      ),
    },
  ];

  return {
    columns,
    selectedKyc,
    setSelectedKyc,
  };
};
