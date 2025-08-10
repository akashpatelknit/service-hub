import React, { useState, useEffect } from 'react';
import {
  Card,
  Avatar,
  Typography,
  Button,
  Space,
  Tag,
  Row,
  Col,
  Tabs,
  Table,
  Timeline,
  Progress,
  Statistic,
  Badge,
  Descriptions,
  Alert,
  List,
  Rate,
} from 'antd';
import {
  BiArrowBack,
  BiEdit,
  BiPhone,
  BiMessage,
  BiBlock,
  BiCheck,
  BiX,
  BiMapPin,
  BiCalendar,
  BiMoney,
  BiStar,
  BiTime,
  BiUser,
  BiShield,
  BiGift,
  BiHistory,
} from 'react-icons/bi';
import {
  FiMail,
  FiSmartphone,
  FiUsers,
  FiCreditCard,
  FiGift,
  FiActivity,
  FiTrendingUp,
  FiMapPin,
  FiCalendar,
} from 'react-icons/fi';
import {
  MdOutlineVerified,
  MdOutlineWarning,
  MdOutlineLocationOn,
  MdOutlineCleaningServices,
  MdOutlinePlumbing,
  MdOutlineElectricalServices,
  MdOutlineAcUnit,
  MdOutlineHandyman,
  MdOutlineCheckCircle,
  MdOutlineCancel,
  MdOutlinePendingActions,
} from 'react-icons/md';

const { Title, Text, Paragraph } = Typography;
const { TabPane } = Tabs;

const UserDetailsPage = ({ userId, onBack }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock detailed user data
  const mockUserDetails = {
    _id: '1',
    firebaseUID: 'firebase_uid_1',
    firstName: 'Priya',
    lastName: 'Sharma',
    middleName: 'Devi',
    userName: 'priya.sharma',
    email: 'priya.sharma@gmail.com',
    phoneNumber: '+91 98765 43210',
    dob: '1992-05-15',
    avatar: 'https://i.pravatar.cc/120?img=1',
    roles: ['user', 'premium'],
    isVerified: true,
    isEmailVerified: true,
    isMobileVerified: true,
    referralCode: 'PRIYA2024',
    referralReward: 500,
    referredBy: null,
    referredUsers: ['user2', 'user3'],
    totalBookings: 12,
    totalSpent: 15450,
    lastActive: '2024-08-09T14:30:00Z',
    joinedDate: '2024-01-15T10:00:00Z',
    membershipType: 'Premium',
    membershipExpiryDate: '2024-12-15',
    walletBalance: 750,
    addresses: [
      {
        _id: 'addr1',
        street: '123 Green Park Society',
        area: 'Koramangala',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560034',
        isDefault: true,
        isCurrent: true,
        type: 'Home',
      },
      {
        _id: 'addr2',
        street: '456 Tech Park',
        area: 'Electronic City',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560100',
        isDefault: false,
        isCurrent: false,
        type: 'Work',
      },
    ],
    bookings: [
      {
        _id: 'booking1',
        serviceType: 'cleaning',
        serviceName: 'Deep House Cleaning',
        date: '2024-08-05',
        time: '10:00 AM',
        amount: 899,
        status: 'completed',
        vendorName: 'Rajesh Kumar',
        vendorRating: 4.8,
        userRating: 5,
        duration: '2 hours',
      },
      {
        _id: 'booking2',
        serviceType: 'plumbing',
        serviceName: 'Kitchen Sink Repair',
        date: '2024-07-28',
        time: '2:00 PM',
        amount: 650,
        status: 'completed',
        vendorName: 'Suresh Singh',
        vendorRating: 4.6,
        userRating: 4,
        duration: '1.5 hours',
      },
      {
        _id: 'booking3',
        serviceType: 'electrical',
        serviceName: 'Fan Installation',
        date: '2024-07-20',
        time: '11:00 AM',
        amount: 450,
        status: 'completed',
        vendorName: 'Vikram Mehta',
        vendorRating: 4.9,
        userRating: 5,
        duration: '1 hour',
      },
    ],
    fcmTokens: [
      {
        token: 'fcm_token_android_1',
        deviceId: 'device_android_1',
        platform: 'android',
        deviceName: 'Samsung Galaxy S21',
        isActive: true,
        createdAt: '2024-01-15T10:00:00Z',
        lastUsed: '2024-08-09T14:25:00Z',
      },
    ],
    loginHistory: [
      { date: '2024-08-09T14:30:00Z', device: 'Mobile App', location: 'Bangalore' },
      { date: '2024-08-08T09:15:00Z', device: 'Mobile App', location: 'Bangalore' },
      { date: '2024-08-07T18:45:00Z', device: 'Web Browser', location: 'Bangalore' },
    ],
    supportTickets: [
      {
        _id: 'ticket1',
        subject: 'Payment not processed',
        status: 'resolved',
        priority: 'medium',
        createdAt: '2024-07-25T10:30:00Z',
        resolvedAt: '2024-07-25T14:20:00Z',
      },
    ],
  };

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      setUser(mockUserDetails);
      setLoading(false);
    }, 1000);
  }, [userId]);

  if (loading || !user) {
    return <div>Loading...</div>;
  }

  const serviceIcons = {
    cleaning: <MdOutlineCleaningServices className="text-blue-600" />,
    plumbing: <MdOutlinePlumbing className="text-green-600" />,
    electrical: <MdOutlineElectricalServices className="text-yellow-600" />,
    ac_repair: <MdOutlineAcUnit className="text-cyan-600" />,
    handyman: <MdOutlineHandyman className="text-orange-600" />,
  };

  const statusIcons = {
    completed: <MdOutlineCheckCircle className="text-green-600" />,
    cancelled: <MdOutlineCancel className="text-red-600" />,
    pending: <MdOutlinePendingActions className="text-yellow-600" />,
  };

  const getVerificationStatus = () => {
    if (user.isVerified && user.isEmailVerified && user.isMobileVerified) {
      return { status: 'success', text: 'Fully Verified', color: 'green' };
    } else if (user.isEmailVerified || user.isMobileVerified) {
      return { status: 'warning', text: 'Partially Verified', color: 'orange' };
    } else {
      return { status: 'error', text: 'Not Verified', color: 'red' };
    }
  };

  const bookingColumns = [
    {
      title: 'Service',
      key: 'service',
      render: (_, record) => (
        <div className="flex items-center gap-3">
          {serviceIcons[record.serviceType]}
          <div>
            <Text className="font-medium">{record.serviceName}</Text>
            <br />
            <Text className="text-gray-500 text-sm">{record.serviceType}</Text>
          </div>
        </div>
      ),
    },
    {
      title: 'Date & Time',
      key: 'datetime',
      render: (_, record) => (
        <div>
          <Text className="font-medium">{record.date}</Text>
          <br />
          <Text className="text-gray-500 text-sm">{record.time}</Text>
        </div>
      ),
    },
    {
      title: 'Vendor',
      key: 'vendor',
      render: (_, record) => (
        <div>
          <Text className="font-medium">{record.vendorName}</Text>
          <br />
          <div className="flex items-center gap-1">
            <BiStar className="text-yellow-500" size={14} />
            <Text className="text-sm">{record.vendorRating}</Text>
          </div>
        </div>
      ),
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount) => <Text className="font-semibold">₹{amount}</Text>,
    },
    {
      title: 'Rating',
      key: 'rating',
      render: (_, record) => <Rate disabled defaultValue={record.userRating} className="text-sm" />,
    },
    {
      title: 'Status',
      key: 'status',
      render: (_, record) => (
        <Tag color={record.status === 'completed' ? 'success' : record.status === 'cancelled' ? 'error' : 'processing'}>
          {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
        </Tag>
      ),
    },
  ];

  const verificationStatus = getVerificationStatus();

  return (
    <div className="w-full min-h-screen">
      {/* User Profile Header */}
      <Card className="mb-6 hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '12px' }}>
        <Row gutter={[24, 24]} align="middle">
          <Col xs={24} sm={8} md={6} lg={4}>
            <div className="text-center">
              <div className="relative inline-block">
                <Avatar size={120} src={user.avatar} className="border-4 border-blue-100">
                  {user.firstName[0]}
                  {user.lastName[0]}
                </Avatar>
                {user.isVerified && (
                  <MdOutlineVerified
                    className="absolute -bottom-2 -right-2 text-green-600 bg-white rounded-full p-1"
                    size={28}
                  />
                )}
              </div>
              <div className="mt-3">
                <Badge status={verificationStatus.status} text={verificationStatus.text} />
              </div>
            </div>
          </Col>

          <Col xs={24} sm={16} md={12} lg={12}>
            <div className="space-y-3">
              <div>
                <Title level={2} className="!mb-1">
                  {user.firstName} {user.middleName} {user.lastName}
                </Title>
                <Text className="text-gray-600">@{user.userName}</Text>
                {user.roles.includes('premium') && (
                  <Tag color="gold" className="ml-2">
                    Premium Member
                  </Tag>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <FiMail className="text-gray-500" />
                  <Text>{user.email}</Text>
                  {user.isEmailVerified && <MdOutlineVerified className="text-green-600" />}
                </div>
                <div className="flex items-center gap-2">
                  <FiSmartphone className="text-gray-500" />
                  <Text>{user.phoneNumber}</Text>
                  {user.isMobileVerified && <MdOutlineVerified className="text-green-600" />}
                </div>
                <div className="flex items-center gap-2">
                  <MdOutlineLocationOn className="text-gray-500" />
                  <Text>
                    {user.addresses[0]?.area}, {user.addresses[0]?.city}
                  </Text>
                </div>
                <div className="flex items-center gap-2">
                  <BiCalendar className="text-gray-500" />
                  <Text>Joined {new Date(user.joinedDate).toLocaleDateString()}</Text>
                </div>
              </div>
            </div>
          </Col>

          <Col xs={24} sm={24} md={6} lg={8}>
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Statistic
                  title="Total Bookings"
                  value={user.totalBookings}
                  prefix={<BiStar className="text-yellow-500" />}
                />
              </Col>
              <Col span={12}>
                <Statistic title="Total Spent" value={user.totalSpent} prefix="₹" precision={0} />
              </Col>
              <Col span={12}>
                <Statistic title="Wallet Balance" value={user.walletBalance} prefix="₹" precision={0} />
              </Col>
              <Col span={12}>
                <Statistic title="Referral Rewards" value={user.referralReward} prefix="₹" precision={0} />
              </Col>
            </Row>
          </Col>
        </Row>

        {/* Action Buttons */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <Space wrap>
            <Button type="primary" icon={<BiEdit />}>
              Edit Profile
            </Button>
            <Button icon={<BiPhone />} className="text-green-600">
              Call User
            </Button>
            <Button icon={<BiMessage />} className="text-blue-600">
              Send Message
            </Button>
            {user.isVerified ? (
              <Button icon={<BiBlock />} danger>
                Block User
              </Button>
            ) : (
              <Button icon={<BiCheck />} className="text-green-600">
                Verify User
              </Button>
            )}
            <Button icon={<FiGift />} className="text-purple-600">
              Send Reward
            </Button>
          </Space>
        </div>
      </Card>

      {/* Detailed Information Tabs */}
      <Card className="hover:shadow-lg transition-shadow duration-300" style={{ borderRadius: '12px' }}>
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          {/* Overview Tab */}
          <TabPane tab="Overview" key="overview">
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={12}>
                <Card title="Account Information" size="small" className="mb-4" style={{ borderRadius: '8px' }}>
                  <Descriptions column={1} size="small">
                    <Descriptions.Item label="User ID">{user._id}</Descriptions.Item>
                    <Descriptions.Item label="Firebase UID">{user.firebaseUID}</Descriptions.Item>
                    <Descriptions.Item label="Date of Birth">
                      {new Date(user.dob).toLocaleDateString()}
                    </Descriptions.Item>
                    <Descriptions.Item label="Referral Code">{user.referralCode}</Descriptions.Item>
                    <Descriptions.Item label="Referred Users">{user.referredUsers.length}</Descriptions.Item>
                    <Descriptions.Item label="Membership Type">{user.membershipType}</Descriptions.Item>
                    <Descriptions.Item label="Membership Expiry">
                      {new Date(user.membershipExpiryDate).toLocaleDateString()}
                    </Descriptions.Item>
                  </Descriptions>
                </Card>

                <Card title="Activity Summary" size="small" style={{ borderRadius: '8px' }}>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <Text>Account Completion</Text>
                      <Progress percent={85} size="small" status="active" strokeColor="#1976D2" />
                    </div>
                    <div className="flex justify-between items-center">
                      <Text>Booking Frequency</Text>
                      <Progress percent={70} size="small" strokeColor="#388E3C" />
                    </div>
                    <div className="flex justify-between items-center">
                      <Text>Customer Satisfaction</Text>
                      <Progress percent={95} size="small" strokeColor="#F57C00" />
                    </div>
                  </div>
                </Card>
              </Col>

              <Col xs={24} lg={12}>
                <Card title="Recent Activity" size="small" style={{ borderRadius: '8px' }}>
                  <Timeline>
                    <Timeline.Item dot={<MdOutlineCheckCircle className="text-green-600" />} color="green">
                      <div>
                        <Text className="font-medium">Booking Completed</Text>
                        <br />
                        <Text className="text-gray-500 text-sm">Deep House Cleaning - Aug 5, 2024</Text>
                      </div>
                    </Timeline.Item>
                    <Timeline.Item dot={<BiMoney className="text-blue-600" />} color="blue">
                      <div>
                        <Text className="font-medium">Payment Successful</Text>
                        <br />
                        <Text className="text-gray-500 text-sm">₹899 paid via UPI - Aug 5, 2024</Text>
                      </div>
                    </Timeline.Item>
                    <Timeline.Item dot={<BiStar className="text-yellow-600" />} color="orange">
                      <div>
                        <Text className="font-medium">Rating Given</Text>
                        <br />
                        <Text className="text-gray-500 text-sm">5 stars to Rajesh Kumar - Aug 5, 2024</Text>
                      </div>
                    </Timeline.Item>
                    <Timeline.Item dot={<FiActivity className="text-purple-600" />} color="purple">
                      <div>
                        <Text className="font-medium">Profile Updated</Text>
                        <br />
                        <Text className="text-gray-500 text-sm">Added new address - Aug 1, 2024</Text>
                      </div>
                    </Timeline.Item>
                  </Timeline>
                </Card>
              </Col>
            </Row>
          </TabPane>

          {/* Booking History Tab */}
          <TabPane tab="Booking History" key="bookings">
            <div className="mb-4">
              <Alert
                message="Booking Summary"
                description={`Total ${user.bookings.length} bookings completed with an average rating of 4.7 stars`}
                type="info"
                showIcon
                className="mb-4"
              />
            </div>
            <Table
              columns={bookingColumns}
              dataSource={user.bookings}
              rowKey="_id"
              pagination={{ pageSize: 10 }}
              scroll={{ x: 800 }}
            />
          </TabPane>

          {/* Addresses Tab */}
          <TabPane tab="Addresses" key="addresses">
            <Row gutter={[16, 16]}>
              {user.addresses.map((address, index) => (
                <Col xs={24} md={12} key={address._id}>
                  <Card
                    title={
                      <div className="flex items-center justify-between">
                        <span>{address.type} Address</span>
                        <div>
                          {address.isDefault && <Tag color="blue">Default</Tag>}
                          {address.isCurrent && <Tag color="green">Current</Tag>}
                        </div>
                      </div>
                    }
                    size="small"
                    style={{ borderRadius: '8px' }}
                    extra={
                      <Space>
                        <Button type="text" size="small" icon={<BiEdit />} />
                        <Button type="text" size="small" icon={<BiX />} danger />
                      </Space>
                    }
                  >
                    <div className="space-y-2">
                      <Text className="block">{address.street}</Text>
                      <Text className="text-gray-600">
                        {address.area}, {address.city}
                      </Text>
                      <Text className="text-gray-600">
                        {address.state} - {address.pincode}
                      </Text>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </TabPane>

          {/* Device & Security Tab */}
          <TabPane tab="Device & Security" key="security">
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={12}>
                <Card title="Registered Devices" size="small" style={{ borderRadius: '8px' }}>
                  <List
                    dataSource={user.fcmTokens}
                    renderItem={(token) => (
                      <List.Item>
                        <List.Item.Meta
                          avatar={
                            <Avatar
                              icon={<FiSmartphone />}
                              style={{
                                backgroundColor: token.isActive ? '#52c41a' : '#d9d9d9',
                              }}
                            />
                          }
                          title={
                            <div className="flex items-center gap-2">
                              <Text>{token.deviceName}</Text>
                              {token.isActive ? (
                                <Badge status="success" text="Active" />
                              ) : (
                                <Badge status="default" text="Inactive" />
                              )}
                            </div>
                          }
                          description={
                            <div>
                              <Text className="text-sm text-gray-600">
                                Platform: {token.platform.charAt(0).toUpperCase() + token.platform.slice(1)}
                              </Text>
                              <br />
                              <Text className="text-xs text-gray-500">
                                Last used: {new Date(token.lastUsed).toLocaleString()}
                              </Text>
                            </div>
                          }
                        />
                      </List.Item>
                    )}
                  />
                </Card>
              </Col>

              <Col xs={24} lg={12}>
                <Card title="Login History" size="small" style={{ borderRadius: '8px' }}>
                  <List
                    dataSource={user.loginHistory}
                    renderItem={(login, index) => (
                      <List.Item>
                        <List.Item.Meta
                          avatar={<Avatar icon={<BiHistory />} />}
                          title={login.device}
                          description={
                            <div>
                              <Text className="text-sm">{new Date(login.date).toLocaleString()}</Text>
                              <br />
                              <Text className="text-xs text-gray-500">Location: {login.location}</Text>
                            </div>
                          }
                        />
                      </List.Item>
                    )}
                  />
                </Card>
              </Col>
            </Row>
          </TabPane>

          {/* Support Tab */}
          <TabPane tab="Support" key="support">
            <Card
              title="Support Tickets"
              size="small"
              style={{ borderRadius: '8px' }}
              extra={
                <Button type="primary" size="small">
                  Create New Ticket
                </Button>
              }
            >
              {user.supportTickets.length > 0 ? (
                <List
                  dataSource={user.supportTickets}
                  renderItem={(ticket) => (
                    <List.Item>
                      <List.Item.Meta
                        title={
                          <div className="flex items-center gap-2">
                            <Text>{ticket.subject}</Text>
                            <Tag color={ticket.status === 'resolved' ? 'success' : 'processing'}>{ticket.status}</Tag>
                            <Tag
                              color={
                                ticket.priority === 'high'
                                  ? 'error'
                                  : ticket.priority === 'medium'
                                    ? 'warning'
                                    : 'default'
                              }
                            >
                              {ticket.priority}
                            </Tag>
                          </div>
                        }
                        description={
                          <div>
                            <Text className="text-sm">Created: {new Date(ticket.createdAt).toLocaleString()}</Text>
                            {ticket.resolvedAt && (
                              <>
                                <br />
                                <Text className="text-sm text-green-600">
                                  Resolved: {new Date(ticket.resolvedAt).toLocaleString()}
                                </Text>
                              </>
                            )}
                          </div>
                        }
                      />
                    </List.Item>
                  )}
                />
              ) : (
                <div className="text-center py-8">
                  <Text className="text-gray-500">No support tickets found</Text>
                </div>
              )}
            </Card>
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default UserDetailsPage;
