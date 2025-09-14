import useModalHandler from '@/hooks/useModal';
import { Button, Space, Typography, Tag, Tooltip, Dropdown, Menu, Avatar, Progress } from 'antd';
import {
  EditOutlined,
  EyeOutlined,
  UserOutlined,
  PhoneOutlined,
  MailOutlined,
  CalendarOutlined,
  HomeOutlined,
  GiftOutlined,
  WalletOutlined,
  TeamOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  CopyOutlined,
  MoreOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  BarChartOutlined,
  SendOutlined,
  StarOutlined,
  BellOutlined,
  MobileOutlined,
  LockOutlined,
  UnlockOutlined,
  CrownOutlined,
} from '@ant-design/icons';
import DeleteWithConfirmation from '@/components/DeleteWithConfirmation';
import { useState } from 'react';
import { useMutate } from '@/hooks/useMutate';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';

const { Text } = Typography;

const useUserContainer = () => {
  const navigate = useNavigate();
  const [isOpen, toggleModal] = useModalHandler();
  const [selectedUser, setSelectedUser] = useState(null);
  const { mutate } = useMutate('DELETE', {
    invalidateKeys: 'users',
  });

  const getRoleColor = (role) => {
    const colors = {
      admin: 'red',
      manager: 'orange',
      vendor: 'blue',
      user: 'green',
      premium: 'purple',
    };
    return colors[role] || 'default';
  };

  const getRoleIcon = (role) => {
    const icons = {
      admin: <CrownOutlined />,
      manager: <TeamOutlined />,
      vendor: <StarOutlined />,
      user: <UserOutlined />,
      premium: <CrownOutlined />,
    };
    return icons[role] || <UserOutlined />;
  };

  const getVerificationStatus = (user) => {
    const verifiedCount = [user.isVerified, user.isEmailVerified, user.isMobileVerified].filter(Boolean).length;

    const totalChecks = 3;
    const percentage = Math.round((verifiedCount / totalChecks) * 100);

    return {
      count: verifiedCount,
      total: totalChecks,
      percentage,
      status: percentage === 100 ? 'verified' : percentage >= 50 ? 'partial' : 'unverified',
    };
  };

  const getVerificationColor = (status) => {
    const colors = {
      verified: 'success',
      partial: 'warning',
      unverified: 'error',
    };
    return colors[status] || 'default';
  };

  const formatPhoneNumber = (phone) => {
    if (!phone) return 'N/A';
    return phone.replace(/(\d{2})(\d{5})(\d{5})/, '+$1 $2-$3');
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return dayjs(date).format('MMM DD, YYYY');
  };

  const getAge = (dob) => {
    if (!dob) return 'N/A';
    return dayjs().diff(dayjs(dob), 'years');
  };

  const calculateReferralEarnings = (referralReward, referredUsers) => {
    const userCount = referredUsers?.length || 0;
    const totalEarnings = referralReward || 0;
    return { userCount, totalEarnings };
  };

  const getAccountStatus = (user) => {
    if (!user.isVerified) return { status: 'pending', text: 'PENDING' };
    if (user.role === 'admin' || user.role === 'manager') return { status: 'admin', text: 'ADMIN' };
    if (user.membership) return { status: 'premium', text: 'PREMIUM' };
    return { status: 'active', text: 'ACTIVE' };
  };

  const columns = [
    // User Profile
    {
      title: 'User Profile',
      key: 'profile',
      width: 280,
      fixed: 'left',
      render: (_, record) => {
        const fullName =
          [record.firstName, record.middleName, record.lastName].filter(Boolean).join(' ') || 'Unnamed User';
        const accountStatus = getAccountStatus(record);

        return (
          <div className="flex items-start gap-3">
            <Avatar size={50} src={record.avatar} icon={<UserOutlined />} className="flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <Text
                className="text-[#1976D2] font-medium cursor-pointer hover:underline block truncate"
                onClick={() => navigate(`/users/${record._id}`)}
              >
                {fullName}
              </Text>
              <div className="flex items-center gap-2 mt-1">
                <PhoneOutlined className="text-xs text-gray-500" />
                <Text className="text-sm text-gray-600">{formatPhoneNumber(record.phoneNumber)}</Text>
              </div>
              {record.email && (
                <div className="flex items-center gap-2">
                  <MailOutlined className="text-xs text-gray-500" />
                  <Text className="text-sm text-gray-600 truncate">{record.email}</Text>
                </div>
              )}
              <div className="flex items-center gap-2 mt-1">
                <Tag color={getRoleColor(record.role)} size="small" icon={getRoleIcon(record.role)}>
                  {record.role.toUpperCase()}
                </Tag>
                <Tag
                  color={
                    accountStatus.status === 'active' ? 'green' : accountStatus.status === 'premium' ? 'purple' : 'blue'
                  }
                  size="small"
                >
                  {accountStatus.text}
                </Tag>
              </div>
            </div>
          </div>
        );
      },
    },

    // Verification Status
    {
      title: 'Verification',
      key: 'verification',
      width: 140,
      render: (_, record) => {
        const verification = getVerificationStatus(record);

        return (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Text className="text-sm font-medium">
                {verification.count}/{verification.total}
              </Text>
              <Text className="text-xs text-gray-500">{verification.percentage}%</Text>
            </div>
            <Progress
              percent={verification.percentage}
              size="small"
              status={getVerificationColor(verification.status)}
              showInfo={false}
            />
            <div className="flex gap-1">
              <Tooltip title="Account Verified">
                {record.isVerified ? (
                  <CheckCircleOutlined className="text-green-500 text-xs" />
                ) : (
                  <CloseCircleOutlined className="text-red-500 text-xs" />
                )}
              </Tooltip>
              <Tooltip title="Email Verified">
                {record.isEmailVerified ? (
                  <MailOutlined className="text-green-500 text-xs" />
                ) : (
                  <MailOutlined className="text-red-500 text-xs" />
                )}
              </Tooltip>
              <Tooltip title="Mobile Verified">
                {record.isMobileVerified ? (
                  <MobileOutlined className="text-green-500 text-xs" />
                ) : (
                  <MobileOutlined className="text-red-500 text-xs" />
                )}
              </Tooltip>
            </div>
          </div>
        );
      },
      filters: [
        { text: 'Fully Verified', value: 'verified' },
        { text: 'Partially Verified', value: 'partial' },
        { text: 'Unverified', value: 'unverified' },
      ],
      onFilter: (value, record) => {
        const verification = getVerificationStatus(record);
        return verification.status === value;
      },
    },

    // Personal Info
    {
      title: 'Personal Info',
      key: 'personalInfo',
      width: 160,
      render: (_, record) => (
        <div className="space-y-1">
          {record.dob && (
            <div className="flex items-center gap-1">
              <CalendarOutlined className="text-blue-500 text-xs" />
              <Text className="text-xs">Age: {getAge(record.dob)}</Text>
            </div>
          )}
          <div className="flex items-center gap-1">
            <CalendarOutlined className="text-green-500 text-xs" />
            <Text className="text-xs">Joined: {formatDate(record.createdAt)}</Text>
          </div>
          {record.addresses?.length > 0 && (
            <div className="flex items-center gap-1">
              <HomeOutlined className="text-purple-500 text-xs" />
              <Text className="text-xs">{record.addresses.length} address(es)</Text>
            </div>
          )}
          {record.bookings?.length > 0 && (
            <Text className="text-xs text-gray-500">{record.bookings.length} booking(s)</Text>
          )}
        </div>
      ),
    },

    // Referral Info
    {
      title: 'Referral',
      key: 'referral',
      width: 140,
      render: (_, record) => {
        const { userCount, totalEarnings } = calculateReferralEarnings(record.referralReward, record.referredUsers);

        return (
          <div className="space-y-1">
            {record.referralCode && (
              <div className="flex items-center gap-1">
                <GiftOutlined className="text-orange-500 text-xs" />
                <Text className="text-xs font-mono">{record.referralCode}</Text>
              </div>
            )}
            <div className="flex items-center gap-1">
              <TeamOutlined className="text-blue-500 text-xs" />
              <Text className="text-xs">{userCount} referred</Text>
            </div>
            {totalEarnings > 0 && (
              <div className="flex items-center gap-1">
                <WalletOutlined className="text-green-500 text-xs" />
                <Text className="text-xs">₹{totalEarnings}</Text>
              </div>
            )}
            {record.referredBy && <Text className="text-xs text-gray-500">Has referrer</Text>}
          </div>
        );
      },
    },

    // Membership & Wallet
    {
      title: 'Membership',
      key: 'membership',
      width: 120,
      render: (_, record) => (
        <div className="space-y-1 text-center">
          {record.membership ? (
            <div>
              <CrownOutlined className="text-yellow-500 mb-1" />
              <Tag color="gold" size="small">
                PREMIUM
              </Tag>
            </div>
          ) : (
            <div>
              <UserOutlined className="text-gray-400 mb-1" />
              <Tag color="default" size="small">
                BASIC
              </Tag>
            </div>
          )}
          {record.wallet && (
            <div className="flex items-center gap-1 justify-center">
              <WalletOutlined className="text-green-500 text-xs" />
              <Text className="text-xs">Wallet</Text>
            </div>
          )}
        </div>
      ),
    },

    // Device Info
    {
      title: 'Device',
      key: 'device',
      width: 120,
      render: (_, record) => (
        <div className="space-y-1">
          {record.fcmToken?.platform && (
            <div className="flex items-center gap-1">
              <MobileOutlined className="text-blue-500 text-xs" />
              <Text className="text-xs capitalize">{record.fcmToken.platform}</Text>
            </div>
          )}
          {record.fcmToken?.deviceName && (
            <Text className="text-xs text-gray-500 truncate">{record.fcmToken.deviceName}</Text>
          )}
          {record.fcmToken?.isActive !== undefined && (
            <Tag color={record.fcmToken.isActive ? 'green' : 'red'} size="small">
              {record.fcmToken.isActive ? 'ONLINE' : 'OFFLINE'}
            </Tag>
          )}
          {record.fcmToken?.lastUsed && (
            <Text className="text-xs text-gray-500">Last: {dayjs(record.fcmToken.lastUsed).fromNow()}</Text>
          )}
        </div>
      ),
    },

    // Quick Actions
    {
      title: 'Actions',
      key: 'actions',
      width: 140,
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="View Profile">
            <Button icon={<EyeOutlined />} size="small" type="text" onClick={() => navigate(`/users/${record._id}`)} />
          </Tooltip>
          <Tooltip title="Edit User">
            <Button
              icon={<EditOutlined />}
              size="small"
              type="text"
              onClick={() => {
                setSelectedUser(record);
                toggleModal();
              }}
            />
          </Tooltip>
          <Tooltip title="Send Notification">
            <Button
              icon={<BellOutlined />}
              size="small"
              type="text"
              onClick={() => navigate(`/notifications/send/${record._id}`)}
            />
          </Tooltip>
          <DeleteWithConfirmation
            title="user"
            onConfirm={() => mutate({ endpoint: `/user/delete/${record._id}` })}
            size="small"
          />
        </Space>
      ),
    },

    // More Actions
    {
      title: 'More',
      key: 'moreActions',
      width: 80,
      fixed: 'right',
      render: (_, record) => (
        <Dropdown
          overlay={
            <Menu>
              <Menu.Item
                key="verify"
                icon={<CheckCircleOutlined />}
                onClick={() => handleVerifyUser(record)}
                disabled={record.isVerified}
              >
                Verify Account
              </Menu.Item>
              <Menu.Item
                key="toggle-status"
                icon={record.isVerified ? <LockOutlined /> : <UnlockOutlined />}
                onClick={() => handleToggleStatus(record)}
              >
                {record.isVerified ? 'Suspend Account' : 'Activate Account'}
              </Menu.Item>
              <Menu.Item key="reset-password" icon={<LockOutlined />} onClick={() => handleResetPassword(record)}>
                Reset Password
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item
                key="view-bookings"
                icon={<CalendarOutlined />}
                onClick={() => navigate(`/bookings?userId=${record._id}`)}
              >
                View Bookings
              </Menu.Item>
              <Menu.Item
                key="view-wallet"
                icon={<WalletOutlined />}
                onClick={() => navigate(`/wallets/${record._id}`)}
                disabled={!record.wallet}
              >
                View Wallet
              </Menu.Item>
              <Menu.Item
                key="referral-tree"
                icon={<TeamOutlined />}
                onClick={() => navigate(`/users/${record._id}/referrals`)}
              >
                Referral Tree
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item
                key="analytics"
                icon={<BarChartOutlined />}
                onClick={() => navigate(`/users/${record._id}/analytics`)}
              >
                User Analytics
              </Menu.Item>
              <Menu.Item key="export" icon={<SendOutlined />} onClick={() => handleExport(record)}>
                Export Data
              </Menu.Item>
            </Menu>
          }
          trigger={['click']}
          placement="bottomRight"
        >
          <Button size="small" type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  // Action Handlers
  const handleVerifyUser = (user) => {
    console.log('Verifying user:', user._id);
    // Implementation for verifying user
  };

  const handleToggleStatus = (user) => {
    console.log('Toggling status for user:', user._id);
    // Implementation for toggling user status
  };

  const handleResetPassword = (user) => {
    console.log('Resetting password for user:', user._id);
    // Implementation for resetting password
  };

  const handleExport = (user) => {
    console.log('Exporting data for user:', user._id);
    // Implementation for exporting user data
  };

  // Additional helper functions
  const getUserActivityStatus = (record) => {
    if (!record.fcmToken?.lastUsed) return { status: 'inactive', color: 'red' };

    const daysSinceActive = dayjs().diff(dayjs(record.fcmToken.lastUsed), 'days');

    if (daysSinceActive <= 1) return { status: 'very-active', color: 'green' };
    if (daysSinceActive <= 7) return { status: 'active', color: 'blue' };
    if (daysSinceActive <= 30) return { status: 'moderate', color: 'orange' };
    return { status: 'inactive', color: 'red' };
  };

  const getRegistrationPeriod = (createdAt) => {
    const days = dayjs().diff(dayjs(createdAt), 'days');
    if (days <= 7) return 'new';
    if (days <= 30) return 'recent';
    if (days <= 90) return 'regular';
    return 'veteran';
  };

  const sortedColumns = columns.map((col) => {
    if (col.key === 'personalInfo' || col.key === 'verification') {
      return {
        ...col,
        sorter: (a, b) => {
          if (col.key === 'personalInfo') {
            return new Date(a.createdAt) - new Date(b.createdAt);
          }
          if (col.key === 'verification') {
            const verificationA = getVerificationStatus(a);
            const verificationB = getVerificationStatus(b);
            return verificationA.percentage - verificationB.percentage;
          }
          return 0;
        },
      };
    }
    return col;
  });

  return {
    isOpen,
    toggleModal,
    columns: sortedColumns,
    selectedUser,
    setSelectedUser,
    // Helper functions
    getRoleColor,
    getRoleIcon,
    getVerificationStatus,
    getVerificationColor,
    formatPhoneNumber,
    formatDate,
    getAge,
    calculateReferralEarnings,
    getAccountStatus,
    getUserActivityStatus,
    getRegistrationPeriod,
    // Action handlers
    handleVerifyUser,
    handleToggleStatus,
    handleResetPassword,
    handleExport,
  };
};

export default useUserContainer;
