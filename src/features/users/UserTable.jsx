import React, { useState, useEffect } from 'react';
import {
  Table,
  Card,
  Input,
  Button,
  Tag,
  Avatar,
  Space,
  Dropdown,
  Menu,
  Badge,
  Tooltip,
  Select,
  DatePicker,
  Row,
  Col,
  Typography,
  Modal,
  message,
  Drawer,
} from 'antd';
import {
  BiSearch,
  BiFilter,
  BiExport,
  BiDotsVerticalRounded,
  BiUser,
  BiPhone,
  BiMessage,
  BiEdit,
  BiBlock,
  BiCheck,
  BiX,
  BiMapPin,
  BiCalendar,
  BiMoney,
  BiStar,
} from 'react-icons/bi';
import { FiUsers, FiMail, FiShield, FiGift, FiSmartphone, FiCreditCard } from 'react-icons/fi';
import { MdOutlineVerified, MdOutlineCancel, MdOutlineWarning, MdOutlineLocationOn } from 'react-icons/md';

const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;
const { Title, Text } = Typography;

const UsersTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    verification: 'all',
    role: 'all',
    dateRange: null,
  });
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const [userDetailsVisible, setUserDetailsVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Mock user data based on your schema
  const mockUsers = [
    {
      _id: '1',
      firebaseUID: 'firebase_uid_1',
      firstName: 'Priya',
      lastName: 'Sharma',
      userName: 'priya.sharma',
      email: 'priya.sharma@gmail.com',
      phoneNumber: '+91 98765 43210',
      dob: '1992-05-15',
      avatar: 'https://i.pravatar.cc/40?img=1',
      roles: ['user'],
      isVerified: true,
      isEmailVerified: true,
      isMobileVerified: true,
      referralCode: 'PRIYA2024',
      referralReward: 500,
      totalBookings: 12,
      totalSpent: 15450,
      lastActive: '2024-08-09T14:30:00Z',
      joinedDate: '2024-01-15T10:00:00Z',
      membershipType: 'Premium',
      addresses: [
        {
          area: 'Koramangala',
          city: 'Bangalore',
          isDefault: true,
        },
      ],
      fcmTokens: [{ platform: 'android', isActive: true, lastUsed: '2024-08-09T14:25:00Z' }],
    },
    {
      _id: '2',
      firebaseUID: 'firebase_uid_2',
      firstName: 'Amit',
      lastName: 'Patel',
      userName: 'amit.patel',
      email: 'amit.patel@yahoo.com',
      phoneNumber: '+91 87654 32109',
      dob: '1988-11-22',
      avatar: 'https://i.pravatar.cc/40?img=2',
      roles: ['user'],
      isVerified: false,
      isEmailVerified: true,
      isMobileVerified: false,
      referralCode: 'AMIT2024',
      referralReward: 250,
      totalBookings: 5,
      totalSpent: 7800,
      lastActive: '2024-08-08T16:45:00Z',
      joinedDate: '2024-03-10T14:20:00Z',
      membershipType: 'Basic',
      addresses: [
        {
          area: 'Whitefield',
          city: 'Bangalore',
          isDefault: true,
        },
      ],
      fcmTokens: [{ platform: 'ios', isActive: false, lastUsed: '2024-08-07T10:15:00Z' }],
    },
    {
      _id: '3',
      firebaseUID: 'firebase_uid_3',
      firstName: 'Sneha',
      lastName: 'Reddy',
      userName: 'sneha.reddy',
      email: 'sneha.reddy@gmail.com',
      phoneNumber: '+91 76543 21098',
      dob: '1995-07-08',
      avatar: 'https://i.pravatar.cc/40?img=3',
      roles: ['user', 'premium'],
      isVerified: true,
      isEmailVerified: true,
      isMobileVerified: true,
      referralCode: 'SNEHA2024',
      referralReward: 750,
      totalBookings: 28,
      totalSpent: 32500,
      lastActive: '2024-08-09T12:15:00Z',
      joinedDate: '2023-12-05T09:30:00Z',
      membershipType: 'Premium',
      addresses: [
        {
          area: 'HSR Layout',
          city: 'Bangalore',
          isDefault: true,
        },
        {
          area: 'Electronic City',
          city: 'Bangalore',
          isDefault: false,
        },
      ],
      fcmTokens: [{ platform: 'android', isActive: true, lastUsed: '2024-08-09T12:10:00Z' }],
    },
    {
      _id: '4',
      firebaseUID: 'firebase_uid_4',
      firstName: 'Ravi',
      lastName: 'Kumar',
      userName: 'ravi.kumar',
      email: 'ravi.kumar@hotmail.com',
      phoneNumber: '+91 65432 10987',
      dob: '1990-03-30',
      avatar: 'https://i.pravatar.cc/40?img=4',
      roles: ['user'],
      isVerified: false,
      isEmailVerified: false,
      isMobileVerified: true,
      referralCode: 'RAVI2024',
      referralReward: 0,
      totalBookings: 2,
      totalSpent: 1200,
      lastActive: '2024-08-06T18:30:00Z',
      joinedDate: '2024-07-20T16:45:00Z',
      membershipType: 'Basic',
      addresses: [
        {
          area: 'Indiranagar',
          city: 'Bangalore',
          isDefault: true,
        },
      ],
      fcmTokens: [],
    },
    {
      _id: '5',
      firebaseUID: 'firebase_uid_5',
      firstName: 'Deepika',
      lastName: 'Joshi',
      userName: 'deepika.joshi',
      email: 'deepika.joshi@gmail.com',
      phoneNumber: '+91 54321 09876',
      dob: '1993-09-12',
      avatar: 'https://i.pravatar.cc/40?img=5',
      roles: ['user'],
      isVerified: true,
      isEmailVerified: true,
      isMobileVerified: true,
      referralCode: 'DEEPIKA2024',
      referralReward: 300,
      totalBookings: 8,
      totalSpent: 9650,
      lastActive: '2024-08-09T11:20:00Z',
      joinedDate: '2024-02-28T12:15:00Z',
      membershipType: 'Basic',
      addresses: [
        {
          area: 'Jayanagar',
          city: 'Bangalore',
          isDefault: true,
        },
      ],
      fcmTokens: [{ platform: 'android', isActive: true, lastUsed: '2024-08-09T11:15:00Z' }],
    },
  ];

  useEffect(() => {
    setUsers(mockUsers);
    setPagination((prev) => ({ ...prev, total: mockUsers.length }));
  }, []);

  // Verification status component
  const VerificationStatus = ({ user }) => {
    const getVerificationBadges = () => {
      const badges = [];

      if (user.isEmailVerified) {
        badges.push(
          <Tooltip title="Email Verified" key="email">
            <Badge status="success" />
            <FiMail className="text-green-600" size={14} />
          </Tooltip>
        );
      } else {
        badges.push(
          <Tooltip title="Email Not Verified" key="email">
            <Badge status="error" />
            <FiMail className="text-red-600" size={14} />
          </Tooltip>
        );
      }

      if (user.isMobileVerified) {
        badges.push(
          <Tooltip title="Mobile Verified" key="mobile">
            <Badge status="success" />
            <FiSmartphone className="text-green-600" size={14} />
          </Tooltip>
        );
      } else {
        badges.push(
          <Tooltip title="Mobile Not Verified" key="mobile">
            <Badge status="error" />
            <FiSmartphone className="text-red-600" size={14} />
          </Tooltip>
        );
      }

      return badges;
    };

    return <Space size={4}>{getVerificationBadges()}</Space>;
  };

  // Activity status component
  const ActivityStatus = ({ lastActive }) => {
    const now = new Date();
    const lastActiveDate = new Date(lastActive);
    const diffInHours = (now - lastActiveDate) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return <Badge status="processing" text="Online" />;
    } else if (diffInHours < 24) {
      return <Badge status="success" text="Recent" />;
    } else if (diffInHours < 168) {
      // 7 days
      return <Badge status="warning" text="This Week" />;
    } else {
      return <Badge status="default" text="Inactive" />;
    }
  };

  const columns = [
    {
      title: 'User Information',
      key: 'userInfo',
      width: 280,
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar size={45} src={record.avatar} className="border-2 border-blue-100">
              {record.firstName[0]}
              {record.lastName[0]}
            </Avatar>
            {record.isVerified && (
              <MdOutlineVerified
                className="absolute -bottom-1 -right-1 text-green-600 bg-white rounded-full"
                size={16}
              />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Text
                className="text-[#1976D2] font-semibold cursor-pointer hover:underline truncate"
                onClick={() => {
                  setSelectedUser(record);
                  setUserDetailsVisible(true);
                }}
              >
                {record.firstName} {record.lastName}
              </Text>
              {record.roles.includes('premium') && (
                <Tag color="gold" className="text-xs px-1">
                  Premium
                </Tag>
              )}
            </div>
            <Text className="text-gray-600 text-sm block truncate">@{record.userName}</Text>
            <Text className="text-gray-500 text-xs block truncate">{record.email}</Text>
          </div>
        </div>
      ),
    },
    {
      title: 'Contact & Location',
      key: 'contact',
      width: 200,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BiPhone size={14} className="text-gray-500" />
            <Text className="text-sm">{record.phoneNumber}</Text>
          </div>
          <div className="flex items-center gap-2">
            <MdOutlineLocationOn size={14} className="text-gray-500" />
            <Text className="text-sm text-gray-600 truncate">
              {record.addresses[0]?.area}, {record.addresses[0]?.city}
            </Text>
          </div>
          <div className="flex items-center gap-2">
            <BiCalendar size={14} className="text-gray-500" />
            <Text className="text-xs text-gray-500">Joined {new Date(record.joinedDate).toLocaleDateString()}</Text>
          </div>
        </div>
      ),
    },
    {
      title: 'Verification Status',
      key: 'verification',
      width: 150,
      render: (_, record) => (
        <div className="space-y-2">
          <VerificationStatus user={record} />
          <div>
            {record.isVerified ? (
              <Tag color="success" className="text-xs">
                <MdOutlineVerified size={12} className="mr-1" />
                Verified
              </Tag>
            ) : (
              <Tag color="warning" className="text-xs">
                <MdOutlineWarning size={12} className="mr-1" />
                Pending
              </Tag>
            )}
          </div>
        </div>
      ),
    },
    {
      title: 'Activity & Engagement',
      key: 'activity',
      width: 180,
      render: (_, record) => (
        <div className="space-y-1">
          <ActivityStatus lastActive={record.lastActive} />
          <div className="flex items-center gap-2">
            <BiStar size={14} className="text-yellow-500" />
            <Text className="text-sm">{record.totalBookings} bookings</Text>
          </div>
          <div className="flex items-center gap-2">
            <BiMoney size={14} className="text-green-500" />
            <Text className="text-sm">₹{record.totalSpent.toLocaleString()}</Text>
          </div>
          <div className="flex items-center gap-2">
            <FiGift size={14} className="text-purple-500" />
            <Text className="text-sm">₹{record.referralReward} rewards</Text>
          </div>
        </div>
      ),
    },
    {
      title: 'Membership',
      key: 'membership',
      width: 120,
      render: (_, record) => (
        <div className="space-y-1">
          <Tag color={record.membershipType === 'Premium' ? 'gold' : 'blue'} className="mb-1">
            {record.membershipType}
          </Tag>
          <div className="text-xs text-gray-500">
            {record.addresses.length} address{record.addresses.length > 1 ? 'es' : ''}
          </div>
          <div className="text-xs text-gray-500">
            {record.fcmTokens.filter((token) => token.isActive).length} device
            {record.fcmTokens.filter((token) => token.isActive).length !== 1 ? 's' : ''}
          </div>
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      render: (_, record) => (
        <Space>
          <Tooltip title="View Profile">
            <Button
              type="text"
              size="small"
              icon={<BiUser />}
              onClick={() => {
                setSelectedUser(record);
                setUserDetailsVisible(true);
              }}
              className="text-blue-600"
            />
          </Tooltip>
          <Tooltip title="Call User">
            <Button type="text" size="small" icon={<BiPhone />} className="text-green-600" />
          </Tooltip>
          <Tooltip title="Send Message">
            <Button type="text" size="small" icon={<BiMessage />} className="text-purple-600" />
          </Tooltip>
          <Dropdown
            overlay={
              <Menu>
                <Menu.Item key="edit" icon={<BiEdit />}>
                  Edit User
                </Menu.Item>
                <Menu.Item key="verify" icon={<BiCheck />}>
                  Mark as Verified
                </Menu.Item>
                <Menu.Item key="block" icon={<BiBlock />} danger>
                  Block User
                </Menu.Item>
              </Menu>
            }
            trigger={['click']}
          >
            <Button type="text" size="small" icon={<BiDotsVerticalRounded />} className="text-gray-600" />
          </Dropdown>
        </Space>
      ),
    },
  ];

  const handleTableChange = (pagination, filters, sorter) => {
    setPagination(pagination);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  };

  return (
    <div className="w-full space-y-6">
      {/* Header Section */}
      <div className="flex justify-between items-start">
        <div>
          <Title level={3} className="!mb-1 !text-[#1976D2] flex items-center gap-3">
            <FiUsers size={28} />
            Users Management
          </Title>
          <Text className="text-gray-600">Manage customer accounts, verification status, and user engagement</Text>
        </div>
        <Space>
          <Button icon={<BiExport />} className="flex items-center">
            Export Users
          </Button>
        </Space>
      </div>

      {/* Filters and Search */}
      <Card className="mb-4" style={{ borderRadius: '8px' }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={8} lg={6}>
            <Search
              placeholder="Search users..."
              value={filters.search}
              onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
              prefix={<BiSearch />}
              allowClear
            />
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select
              placeholder="Verification"
              style={{ width: '100%' }}
              value={filters.verification}
              onChange={(value) => setFilters((prev) => ({ ...prev, verification: value }))}
            >
              <Option value="all">All Status</Option>
              <Option value="verified">Verified</Option>
              <Option value="pending">Pending</Option>
              <Option value="rejected">Rejected</Option>
            </Select>
          </Col>
          <Col xs={12} sm={6} md={4} lg={3}>
            <Select
              placeholder="Membership"
              style={{ width: '100%' }}
              value={filters.role}
              onChange={(value) => setFilters((prev) => ({ ...prev, role: value }))}
            >
              <Option value="all">All Types</Option>
              <Option value="basic">Basic</Option>
              <Option value="premium">Premium</Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={8} lg={6}>
            <RangePicker
              style={{ width: '100%' }}
              placeholder={['Join Date From', 'Join Date To']}
              value={filters.dateRange}
              onChange={(dates) => setFilters((prev) => ({ ...prev, dateRange: dates }))}
            />
          </Col>
          <Col xs={24} sm={12} md={4} lg={3}>
            <Button icon={<BiFilter />} style={{ width: '100%' }} className="flex items-center justify-center">
              Advanced
            </Button>
          </Col>
        </Row>
      </Card>

      {/* Users Table */}
      <Card
        className="hover:shadow-lg transition-shadow duration-300"
        style={{ borderRadius: '12px', border: '1px solid #e0e0e0' }}
        styles={{ body: { padding: 0 } }}
      >
        <Table
          columns={columns}
          dataSource={users}
          rowKey="_id"
          loading={loading}
          pagination={{
            ...pagination,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} users`,
          }}
          rowSelection={rowSelection}
          onChange={handleTableChange}
          scroll={{ x: 1200 }}
          className="homekrew-users-table"
          rowClassName="hover:bg-blue-50 transition-colors duration-200"
        />
      </Card>

      {/* Bulk Actions */}
      {selectedRowKeys.length > 0 && (
        <Card className="fixed bottom-4 right-4 shadow-lg z-50" style={{ borderRadius: '8px' }}>
          <div className="flex items-center gap-3">
            <Text className="font-medium">
              {selectedRowKeys.length} user{selectedRowKeys.length > 1 ? 's' : ''} selected
            </Text>
            <Space>
              <Button size="small" icon={<BiCheck />}>
                Verify All
              </Button>
              <Button size="small" icon={<BiMessage />}>
                Send Message
              </Button>
              <Button size="small" icon={<BiExport />}>
                Export Selected
              </Button>
              <Button size="small" icon={<BiX />} onClick={() => setSelectedRowKeys([])}>
                Clear
              </Button>
            </Space>
          </div>
        </Card>
      )}
    </div>
  );
};

export default UsersTable;
