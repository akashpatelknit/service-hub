import React from 'react';
import { Card, Row, Col, Statistic, Progress } from 'antd';
import {
  UserOutlined,
  CheckCircleOutlined,
  MailOutlined,
  MobileOutlined,
  BlockOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const UserStatsDashboard = () => {
  const data = {
    overview: {
      totalUsers: 14,
      verifiedUsers: 13,
      emailVerifiedUsers: 0,
      mobileVerifiedUsers: 13,
      blockedUsers: 0,
      usersWithAvatar: 14,
      totalReferralRewards: 0,
      avgReferralReward: 0,
    },
    verificationStats: [
      {
        _id: {
          isVerified: false,
          isEmailVerified: false,
          isMobileVerified: false,
        },
        count: 1,
      },
      {
        _id: {
          isVerified: true,
          isEmailVerified: false,
          isMobileVerified: true,
        },
        count: 13,
      },
    ],
    addressStats: {
      usersWithAddresses: 6,
      avgAddressesPerUser: 0.43,
    },
    bookingStats: {
      usersWithBookings: 6,
      totalBookings: 46,
      avgBookingsPerUser: 3.29,
    },
    membershipStats: {
      usersWithMembership: 14,
    },
    registrationTrend: [
      { _id: { year: 2025, month: 9 }, count: 1 },
      { _id: { year: 2025, month: 10 }, count: 2 },
      { _id: { year: 2025, month: 11 }, count: 11 },
    ],
  };

  const verificationRate = (data.overview.verifiedUsers / data.overview.totalUsers) * 100;
  const avatarRate = (data.overview.usersWithAvatar / data.overview.totalUsers) * 100;

  const verificationChartData = [
    { name: 'Verified', value: data.overview.verifiedUsers, color: '#52c41a' },
    { name: 'Unverified', value: data.overview.totalUsers - data.overview.verifiedUsers, color: '#ff4d4f' },
  ];

  const verificationTypeData = [
    { name: 'Mobile Verified', value: data.overview.mobileVerifiedUsers },
    { name: 'Email Verified', value: data.overview.emailVerifiedUsers },
    { name: 'Not Verified', value: data.overview.totalUsers - data.overview.verifiedUsers },
  ];

  const registrationTrendData = data.registrationTrend
    .map((item) => ({
      month: `${item._id.year}-${String(item._id.month).padStart(2, '0')}`,
      users: item.count,
    }))
    .reverse();

  const activityData = [
    { name: 'Users with Addresses', value: data.addressStats.usersWithAddresses, total: data.overview.totalUsers },
    { name: 'Users with Bookings', value: data.bookingStats.usersWithBookings, total: data.overview.totalUsers },
    { name: 'Users with Membership', value: data.membershipStats.usersWithMembership, total: data.overview.totalUsers },
  ];

  const COLORS = ['#52c41a', '#ff4d4f', '#faad14', '#1890ff', '#722ed1'];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">User Analytics Dashboard</h1>

      {/* Overview Cards */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Total Users"
              value={data.overview.totalUsers}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Verified Users"
              value={data.overview.verifiedUsers}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
            <Progress percent={verificationRate} size="small" status="active" />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Mobile Verified"
              value={data.overview.mobileVerifiedUsers}
              prefix={<MobileOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Users with Avatar"
              value={data.overview.usersWithAvatar}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
            <Progress percent={avatarRate} size="small" status="active" strokeColor="#722ed1" />
          </Card>
        </Col>
      </Row>

      {/* Charts Row 1 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} lg={12}>
          <Card title="User Verification Status" className="h-full">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={verificationChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {verificationChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Verification Methods" className="h-full">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={verificationTypeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#1890ff" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* Charts Row 2 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} lg={12}>
          <Card title="Registration Trend" className="h-full">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={registrationTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="users" stroke="#52c41a" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="User Activity Overview" className="h-full">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={activityData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, data.overview.totalUsers]} />
                <YAxis type="category" dataKey="name" width={150} />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#722ed1" name="Active Users" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* Additional Stats Cards */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={8}>
          <Card title="Booking Statistics" className="h-full">
            <Statistic
              title="Total Bookings"
              value={data.bookingStats.totalBookings}
              suffix={`/ ${data.bookingStats.usersWithBookings} users`}
            />
            <div className="mt-4">
              <p className="text-gray-600">
                Avg per User: <span className="font-semibold">{data.bookingStats.avgBookingsPerUser.toFixed(2)}</span>
              </p>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={8}>
          <Card title="Address Statistics" className="h-full">
            <Statistic
              title="Users with Addresses"
              value={data.addressStats.usersWithAddresses}
              suffix={`/ ${data.overview.totalUsers}`}
            />
            <div className="mt-4">
              <p className="text-gray-600">
                Avg per User: <span className="font-semibold">{data.addressStats.avgAddressesPerUser.toFixed(2)}</span>
              </p>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={8}>
          <Card title="Membership" className="h-full">
            <Statistic
              title="Active Memberships"
              value={data.membershipStats.usersWithMembership}
              suffix={`/ ${data.overview.totalUsers}`}
            />
            <div className="mt-4">
              <Progress
                percent={(data.membershipStats.usersWithMembership / data.overview.totalUsers) * 100}
                status="active"
                strokeColor="#52c41a"
              />
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default UserStatsDashboard;
