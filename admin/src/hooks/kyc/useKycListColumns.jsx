import dayjs from 'dayjs';
import { Button, Tag, Tooltip, Typography, Avatar, Space } from 'antd';
import { EyeOutlined, UserOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { KYC_STATUS_COLORS, KYC_STATUS_LABELS } from '@/constants/kycStatus';

const { Text } = Typography;

// Only used by KYCList.jsx — the KYC review table's column definitions, split out so
// the list component itself stays focused on layout/filtering.
export const useKycListColumns = () => {
  const navigate = useNavigate();

  const columns = [
    {
      title: 'Vendor',
      key: 'vendor',
      width: 240,
      fixed: 'left',
      render: (_, record) => {
        const vendor = record.vendor;
        const fullName = [vendor?.firstName, vendor?.lastName].filter(Boolean).join(' ') || 'Unknown vendor';
        return (
          <div className="flex items-center gap-3">
            <Avatar size={40} shape="square" icon={<UserOutlined />}>
              {vendor?.firstName?.[0]}
              {vendor?.lastName?.[0]}
            </Avatar>
            <div className="flex-1 min-w-0">
              <Text
                className="text-[#1976D2] font-medium cursor-pointer hover:underline block truncate"
                onClick={() => navigate(`/kyc/${vendor?._id}`)}
              >
                {fullName}
              </Text>
              <Text className="text-gray-600 text-sm block truncate">{vendor?.email}</Text>
              <Text className="text-gray-500 text-xs block">{vendor?.phoneNumber}</Text>
            </div>
          </div>
        );
      },
    },
    {
      title: 'Documents',
      key: 'documents',
      width: 200,
      render: (_, record) => {
        const primary = record.documents?.primaryDocument;
        const secondary = record.documents?.secondaryDocument;
        if (!primary) return <Text type="secondary">Not submitted</Text>;
        return (
          <Space size="small" wrap>
            <Tooltip title={`Document #${primary.number}`}>
              <Tag color="blue">{primary.type?.replace('_', ' ').toUpperCase()}</Tag>
            </Tooltip>
            {secondary && (
              <Tooltip title={`Document #${secondary.number}`}>
                <Tag color="blue">{secondary.type?.replace('_', ' ').toUpperCase()}</Tag>
              </Tooltip>
            )}
          </Space>
        );
      },
    },
    {
      title: 'Status',
      key: 'status',
      width: 170,
      render: (_, record) => <Tag color={KYC_STATUS_COLORS[record.status]}>{KYC_STATUS_LABELS[record.status] || record.status}</Tag>,
    },
    {
      title: 'Submitted',
      key: 'submitted',
      width: 150,
      render: (_, record) => <Text className="text-sm">{record.createdAt ? dayjs(record.createdAt).format('DD MMM YYYY') : '—'}</Text>,
    },
    {
      title: 'Last Updated',
      key: 'updated',
      width: 150,
      render: (_, record) => <Text className="text-sm">{record.updatedAt ? dayjs(record.updatedAt).format('DD MMM YYYY') : '—'}</Text>,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 80,
      fixed: 'right',
      render: (_, record) => (
        <Tooltip title="View Details">
          <Button onClick={() => navigate(`/kyc/${record.vendor?._id}`)} shape="square" size="small" icon={<EyeOutlined />} />
        </Tooltip>
      ),
    },
  ];

  return { columns };
};
