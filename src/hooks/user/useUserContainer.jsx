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
  CreditCardOutlined,
  DollarOutlined,
  EnvironmentOutlined,
  TagOutlined,
  DeleteOutlined,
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
    {
      title: 'User Profile',
      key: 'profile',
      width: 200,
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

                <Tag
                  color={
                    accountStatus.status === 'active' ? 'green' : accountStatus.status === 'premium' ? 'purple' : 'blue'
                  }
                  size="small"
                  className="ml-2"
                >
                  {accountStatus.text}
                </Tag>
              </Text>
              <div className="flex items-center gap-2 mt-1">
                <PhoneOutlined className="text-xs text-gray-500" />
                <Text className="text-sm text-gray-600 space-x-2">
                  {formatPhoneNumber(record.phoneNumber)}

                  {record.isMobileVerified ? (
                    <CheckCircleOutlined className="text-green-500 ml-2" />
                  ) : (
                    <CloseCircleOutlined className="text-red-500 ml-2" />
                  )}
                </Text>
              </div>
              {record.email && (
                <div className="flex items-center gap-2">
                  <MailOutlined className="text-xs text-gray-500" />
                  <Text className="text-sm text-gray-600 truncate">
                    {record.email}

                    {record.isEmailVerified ? (
                      <CheckCircleOutlined className="text-green-500 ml-2" />
                    ) : (
                      <CloseCircleOutlined className="text-red-500 ml-2" />
                    )}
                  </Text>
                </div>
              )}
            </div>
          </div>
        );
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

    // NEW: Account Status & Activity
    {
      title: 'Account Status',
      key: 'accountStatus',
      width: 150,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1">
            {record.isVerified ? (
              <Tag icon={<CheckCircleOutlined />} color="success" size="small">
                Verified
              </Tag>
            ) : (
              <Tag icon={<CloseCircleOutlined />} color="default" size="small">
                Unverified
              </Tag>
            )}
          </div>
          <div className="flex items-center gap-1">
            {record.isBlocked ? (
              <Tag icon={<LockOutlined />} color="error" size="small">
                Blocked
              </Tag>
            ) : (
              <Tag icon={<UnlockOutlined />} color="success" size="small">
                Active
              </Tag>
            )}
          </div>
          {record.isDeleted && (
            <Tag icon={<DeleteOutlined />} color="red" size="small">
              Deleted
            </Tag>
          )}
          <Text className="text-xs text-gray-500">Updated: {formatDate(record.updatedAt)}</Text>
        </div>
      ),
    },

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
      width: 180,
      render: (_, record) => (
        <div className="space-y-1">
          {record.membership ? (
            <>
              <div className="flex items-center gap-1">
                <CrownOutlined className="text-yellow-500" />
                <Tag color="gold" size="small">
                  {record?.membership?.plan?.name}
                </Tag>
              </div>
              <div className="flex items-center gap-1">
                <Tag color={record.membership.status === 'ACTIVE' ? 'green' : 'default'} size="small">
                  {record.membership.status}
                </Tag>
              </div>
              {record.membership.membershipUsage && (
                <div className="flex items-center gap-1">
                  <Text className="text-xs text-gray-600">Usage: ₹{record.membership.membershipUsage}</Text>
                </div>
              )}
              <Text className="text-xs text-gray-500">Expires: {formatDate(record.membership.endDate)}</Text>
              {record.membership.autoRenew && (
                <Tag color="blue" size="small" icon={<SyncOutlined />}>
                  Auto-renew
                </Tag>
              )}
            </>
          ) : (
            <Text className="text-xs text-gray-400">No membership</Text>
          )}
        </div>
      ),
    },

    // NEW: Location Info
    {
      title: 'Location',
      key: 'location',
      width: 140,
      render: (_, record) => {
        const defaultAddress = record.addresses?.find((addr) => addr.isDefault)?.address;

        return (
          <div className="space-y-1">
            {defaultAddress ? (
              <>
                <div className="flex items-center gap-1">
                  <EnvironmentOutlined className="text-red-500 text-xs" />
                  <Text className="text-xs font-medium">{defaultAddress.completeAddress}</Text>
                </div>
                {defaultAddress.addressType && (
                  <Tag size="small" color="blue">
                    {defaultAddress.addressType}
                  </Tag>
                )}
              </>
            ) : (
              <Text className="text-xs text-gray-400">No address</Text>
            )}
          </div>
        );
      },
    },

    // Quick Actions
    {
      title: 'Actions',
      key: 'actions',
      width: 100,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="View Profile">
            <Button icon={<EyeOutlined />} size="small" type="text" onClick={() => navigate(`/users/${record._id}`)} />
          </Tooltip>
          <DeleteWithConfirmation
            title="user"
            onConfirm={() => mutate({ endpoint: `/user/delete/${record._id}` })}
            size="small"
          />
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
                  icon={record.isBlocked ? <UnlockOutlined /> : <LockOutlined />}
                  onClick={() => handleToggleStatus(record)}
                >
                  {record.isBlocked ? 'Unblock Account' : 'Block Account'}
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
                  View Bookings ({record.bookings?.length || 0})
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
        </Space>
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
  };
};

export default useUserContainer;
