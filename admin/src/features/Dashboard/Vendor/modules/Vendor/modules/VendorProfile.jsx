import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Flex,
  Card,
  Row,
  Col,
  Typography,
  Tabs,
  Button,
  Space,
  Statistic,
  Tag,
  Avatar,
  Badge,
  Progress,
  Timeline,
  Descriptions,
  Alert,
  message,
} from 'antd';

import {
  UserOutlined,
  EditOutlined,
  PhoneOutlined,
  MailOutlined,
  CalendarOutlined,
  DollarOutlined,
  SafetyOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
  WifiOutlined,
  ArrowLeftOutlined,
  SettingOutlined,
  FileTextOutlined,
  BankOutlined,
} from '@ant-design/icons';

import { useVendorById } from '../../../../../../hooks/queries/useVendorQueries';
import { useVendorTransactions } from '@/hooks/queries/useTransactionQueries';
import useVendorProfile from '@/hooks/useVendorProfie';
import DataTable from '@/components/table/DataTable';
import { useDataFetch } from '@/hooks/useData';
import { ENDPOINTS } from '@/apis/endpoints';
import { useMutate } from '@/hooks/useMutate';

const { Title, Text } = Typography;
const { TabPane } = Tabs;
import { Rate } from 'antd';

const RatingCard = ({ rating }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-semibold text-gray-900">{rating.user?.name || 'Anonymous'}</h4>
          <div className="flex items-center gap-2 mt-1">
            <Rate allowHalf disabled value={rating.rating} />
            <span className="text-sm text-gray-600">{rating.rating}</span>

            {rating.verifiedPurchase && (
              <Tag color="green" className="ml-2">
                Verified
              </Tag>
            )}
          </div>
        </div>

        <span className="text-xs text-gray-500">{rating.createdAt}</span>
      </div>

      {/* Comment */}
      {rating.comment && <p className="text-gray-700 mt-3 leading-relaxed">{rating.comment}</p>}

      {/* Images */}
      {rating.images?.length > 0 && (
        <div className="flex gap-2 mt-3">
          {rating.images.map((img, idx) => (
            <img key={idx} src={img} alt="review" className="w-16 h-16 rounded-lg object-cover border" />
          ))}
        </div>
      )}
    </div>
  );
};

const VendorProfile = () => {
  const params = useParams();
  const navigate = useNavigate();
  const { serviceColumns, transactionColumns, bookingsColumns } = useVendorProfile();

  const [activeTab, setActiveTab] = useState('overview');

  const { data, isLoading, refetch } = useVendorById(params.id);
  const { data: vendorTransactions, isLoading: transactionLoading } = useVendorTransactions(params.id);
  const { data: services } = useDataFetch(ENDPOINTS.VENDOR_SERVICES.SERVICES_BY_VENDOR(params.id));
  const { data: bookings } = useDataFetch(ENDPOINTS.BOOKINGS.VENDOR_BY_ID(params.id));
  const { data: ratings } = useDataFetch(ENDPOINTS.RATING.VENDOR_RATINGS(params.id));

  const { mutateAsync: vendorManagement } = useMutate('POST', {
    onSuccess: () => {
      message.success('Vendor updated successfully');
      refetch();
    },
    onError: (error) => {
      message.error(`Failed to update vendor: ${error.message}`);
    },
  });

  const vendorServices = services?.services || [];
  const vendorBookings = bookings?.bookings || [];

  const vendorProfile = data;
  const transactionTableData = vendorTransactions?.transactions || [];

  const getVerificationStatus = () => {
    if (!vendorProfile) return { status: 'default', text: 'Loading...', color: 'gray' };

    if (vendorProfile.isVerified && vendorProfile.isKYCVerified) {
      return { status: 'success', text: 'Fully Verified', color: 'green' };
    } else if (vendorProfile.isVerified || vendorProfile.isKYCVerified) {
      return { status: 'warning', text: 'Partially Verified', color: 'orange' };
    } else {
      return { status: 'error', text: 'Not Verified', color: 'red' };
    }
  };

  const getVerificationProgress = () => {
    if (!vendorProfile) return 0;

    let completed = 0;
    const total = 6;

    if (vendorProfile.isEmailVerified) completed++;
    if (vendorProfile.isMobileVerified) completed++;
    if (vendorProfile.isKYCVerified) completed++;
    if (vendorProfile.isKYCPaymentVerified) completed++;
    if (vendorProfile.documentType && vendorProfile.documentImage) completed++;
    if (vendorProfile.avatar) completed++;

    return Math.round((completed / total) * 100);
  };

  const verificationStatus = getVerificationStatus();
  const verificationProgress = getVerificationProgress();

  const handleVendorManagement = async (data) => {
    await vendorManagement({
      endpoint: ENDPOINTS.ADMIN.VENDOR.VENDOR_MANAGEMENT(params.id),
      data: {
        ...data,
        vendorId: params.id,
      },
    });
  };

  if (isLoading) {
    return 'Loading...';
  }

  return (
    <div className="w-full space-y-4 min-h-screen">
      <div className="flex items-center gap-3 mb-4">
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)} className="flex items-center">
          Go Back
        </Button>
      </div>

      <Card style={{ borderRadius: '12px' }}>
        <Row gutter={[24, 24]} align="middle">
          <Col xs={24} sm={8} md={6} lg={4}>
            <div className="text-center">
              <div className="relative inline-block">
                <Avatar
                  size={120}
                  src={vendorProfile?.selfieImage || vendorProfile?.avatar}
                  className="border-4 border-blue-100"
                  icon={<UserOutlined />}
                >
                  {vendorProfile?.firstName?.[0]}
                  {vendorProfile?.lastName?.[0]}
                </Avatar>
                {vendorProfile?.isVerified && (
                  <CheckCircleOutlined
                    className="absolute -bottom-2 -right-2 text-green-600 bg-white rounded-full p-1"
                    style={{ fontSize: '24px' }}
                  />
                )}
                {vendorProfile?.isOnline && (
                  <Badge status="success" className="absolute -top-2 -right-2" title="Online" />
                )}
              </div>
              <div className="mt-3 space-y-1">
                <Badge status={verificationStatus.status} text={verificationStatus.text} />
                {vendorProfile?.roles?.includes('admin') && (
                  <div>
                    <Tag color="purple">ADMIN</Tag>
                  </div>
                )}
              </div>
            </div>
          </Col>

          <Col xs={24} sm={16} md={12} lg={12}>
            <div className="space-y-3">
              <div className="capitalize">
                <Title level={2} className="!mb-1">
                  {vendorProfile?.firstName} {vendorProfile?.middleName} {vendorProfile?.lastName}
                </Title>
                <Text className="text-gray-600">Vendor ID: {vendorProfile?._id}</Text>
                <div className="flex items-center gap-2 mt-2">
                  <Tag color={vendorProfile?.isBlocked ? 'red' : 'green'}>
                    {vendorProfile?.isBlocked ? 'BLOCKED' : 'ACTIVE'}
                  </Tag>
                  <Tag color={vendorProfile?.isAvailable ? 'green' : 'orange'}>
                    {vendorProfile?.isAvailable ? 'Available' : 'Unavailable'}
                  </Tag>
                  {vendorProfile?.isOnline && (
                    <Tag color="blue" icon={<WifiOutlined />}>
                      ONLINE
                    </Tag>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MailOutlined className="text-gray-500" />
                  <Text>{vendorProfile?.email}</Text>
                  {vendorProfile?.isEmailVerified && <CheckCircleOutlined className="text-green-600" />}
                </div>
                <div className="flex items-center gap-2">
                  <PhoneOutlined className="text-gray-500" />
                  <Text>{vendorProfile?.phoneNumber}</Text>
                  {vendorProfile?.isMobileVerified && <CheckCircleOutlined className="text-green-600" />}
                </div>
                <div className="flex items-center gap-2">
                  <CalendarOutlined className="text-gray-500" />
                  <Text>Joined {dayjs(vendorProfile?.createdAt).format('DD MMM YYYY')}</Text>
                </div>
                {vendorProfile?.lastSeen && (
                  <div className="flex items-center gap-2">
                    <ClockCircleOutlined className="text-gray-500" />
                    <Text>Last seen {dayjs(vendorProfile?.lastSeen).format('DD MMM YYYY, HH:mm')}</Text>
                  </div>
                )}
              </div>
            </div>
          </Col>

          <Col xs={24} sm={24} md={6} lg={8}>
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Statistic
                  title="Total Services"
                  value={vendorServices.length}
                  prefix={<SettingOutlined className="text-blue-500" />}
                  valueStyle={{ fontSize: '18px' }}
                />
              </Col>
              <Col span={12}>
                <Statistic
                  title="Total Bookings"
                  value={vendorBookings.length}
                  prefix={<FileTextOutlined className="text-green-500" />}
                  valueStyle={{ fontSize: '18px' }}
                />
              </Col>
              <Col span={12}>
                <Statistic
                  title="Wallet Balance"
                  value={vendorProfile?.wallet?.balance || 0}
                  prefix="₹"
                  precision={2}
                  valueStyle={{ fontSize: '18px', color: '#faad14' }}
                />
              </Col>
              <Col span={12}>
                <Statistic
                  title="Referral Reward"
                  value={vendorProfile?.referralReward || 0}
                  prefix="₹"
                  precision={0}
                  valueStyle={{ fontSize: '18px', color: '#722ed1' }}
                />
              </Col>
            </Row>
          </Col>
        </Row>

        {/* Action Buttons */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <Space wrap>
            {/* <Button type="primary" icon={<EditOutlined />}>
              Edit Profile
            </Button> */}
            {vendorProfile?.isBlocked ? (
              <Button
                icon={<CheckCircleOutlined />}
                className="text-green-600"
                onClick={() => handleVendorManagement({ isBlocked: false })}
              >
                Unblock Vendor
              </Button>
            ) : (
              <Button icon={<CloseCircleOutlined />} danger onClick={() => handleVendorManagement({ isBlocked: true })}>
                Block Vendor
              </Button>
            )}
            <Button
              icon={<SafetyOutlined />}
              className="text-purple-600"
              onClick={() => navigate(`/kyc/${vendorProfile?.kyc}`)}
            >
              View KYC
            </Button>
          </Space>
        </div>
      </Card>

      {/* Main Content Tabs */}
      <Card style={{ borderRadius: '12px' }}>
        <Tabs activeKey={activeTab} onChange={setActiveTab} size="large">
          <TabPane tab="Overview" key="overview">
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={12}>
                <Card title="Verification Status" size="small" className="mb-4" style={{ borderRadius: '8px' }}>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <Text>Profile Completion</Text>
                      <Progress percent={verificationProgress} size="small" status="active" strokeColor="#1976D2" />
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <MailOutlined className="text-gray-500" />
                          <Text>Email Verification</Text>
                        </div>
                        {vendorProfile?.isEmailVerified ? (
                          <CheckCircleOutlined className="text-green-600" />
                        ) : (
                          <CloseCircleOutlined className="text-red-600" />
                        )}
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <PhoneOutlined className="text-gray-500" />
                          <Text>Mobile Verification</Text>
                        </div>
                        {vendorProfile?.isMobileVerified ? (
                          <CheckCircleOutlined className="text-green-600" />
                        ) : (
                          <CloseCircleOutlined className="text-red-600" />
                        )}
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <SafetyOutlined className="text-gray-500" />
                          <Text>KYC Verification</Text>
                        </div>
                        {vendorProfile?.isKYCVerified ? (
                          <CheckCircleOutlined className="text-green-600" />
                        ) : (
                          <CloseCircleOutlined className="text-red-600" />
                        )}
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <DollarOutlined className="text-gray-500" />
                          <Text>Payment Verification</Text>
                        </div>
                        {vendorProfile?.isKYCPaymentVerified ? (
                          <CheckCircleOutlined className="text-green-600" />
                        ) : (
                          <CloseCircleOutlined className="text-red-600" />
                        )}
                      </div>
                    </div>
                  </div>
                </Card>

                <Card title="Personal Information" size="small" style={{ borderRadius: '8px' }}>
                  <Descriptions column={1} size="small">
                    <Descriptions.Item label="Full Name">
                      {vendorProfile?.firstName} {vendorProfile?.middleName} {vendorProfile?.lastName}
                    </Descriptions.Item>
                    <Descriptions.Item label="Date of Birth">
                      {vendorProfile?.dob ? dayjs(vendorProfile.dob).format('DD MMM YYYY') : 'Not provided'}
                    </Descriptions.Item>
                    <Descriptions.Item label="Purpose">{vendorProfile?.purpose || 'Not specified'}</Descriptions.Item>
                    <Descriptions.Item label="Document Type">
                      {vendorProfile?.documentType ? (
                        <Tag color="blue">{vendorProfile.documentType.toUpperCase()}</Tag>
                      ) : (
                        'Not provided'
                      )}
                    </Descriptions.Item>
                    <Descriptions.Item label="Referral Code">
                      {vendorProfile?.referralCode ? (
                        <Tag color="purple" className="font-mono">
                          {vendorProfile.referralCode}
                        </Tag>
                      ) : (
                        'Not generated'
                      )}
                    </Descriptions.Item>
                  </Descriptions>
                </Card>
              </Col>

              <Col xs={24} lg={12}>
                <Card title="Activity Timeline" size="small" className="mb-4" style={{ borderRadius: '8px' }}>
                  <Timeline>
                    <Timeline.Item dot={<UserOutlined className="text-blue-600" />} color="blue">
                      <div>
                        <Text className="font-medium">Account Created</Text>
                        <br />
                        <Text className="text-gray-500 text-sm">
                          {dayjs(vendorProfile?.createdAt).format('DD MMM YYYY, HH:mm')}
                        </Text>
                      </div>
                    </Timeline.Item>

                    {vendorProfile?.isEmailVerified && (
                      <Timeline.Item dot={<MailOutlined className="text-green-600" />} color="green">
                        <div>
                          <Text className="font-medium">Email Verified</Text>
                          <br />
                          <Text className="text-gray-500 text-sm">Email verification completed</Text>
                        </div>
                      </Timeline.Item>
                    )}

                    {vendorProfile?.isKYCVerified && (
                      <Timeline.Item dot={<SafetyOutlined className="text-purple-600" />} color="purple">
                        <div>
                          <Text className="font-medium">KYC Approved</Text>
                          <br />
                          <Text className="text-gray-500 text-sm">Identity verification completed</Text>
                        </div>
                      </Timeline.Item>
                    )}

                    {vendorProfile?.lastSeen && (
                      <Timeline.Item dot={<WifiOutlined className="text-orange-600" />} color="orange">
                        <div>
                          <Text className="font-medium">Last Activity</Text>
                          <br />
                          <Text className="text-gray-500 text-sm">
                            {dayjs(vendorProfile.lastSeen).format('DD MMM YYYY, HH:mm')}
                          </Text>
                        </div>
                      </Timeline.Item>
                    )}
                  </Timeline>
                </Card>

                {(vendorProfile?.isBlocked || !vendorProfile?.isVerified) && (
                  <Alert
                    message="Account Status Alert"
                    description={
                      vendorProfile?.isBlocked
                        ? 'This vendor account is currently blocked and cannot access services.'
                        : 'This vendor account requires verification to access full features.'
                    }
                    type={vendorProfile?.isBlocked ? 'error' : 'warning'}
                    showIcon
                    className="mb-4"
                  />
                )}
              </Col>
            </Row>
          </TabPane>

          <TabPane tab={`Services (${vendorServices.length})`} key="services">
            <DataTable columns={serviceColumns} tableData={vendorServices} isScroll={false} size="small" />
          </TabPane>

          <TabPane tab={`Bookings (${vendorBookings.length})`} key="bookings">
            <DataTable columns={bookingsColumns} tableData={vendorBookings} isScroll={false} size="small" />
          </TabPane>

          <TabPane tab={`Transactions (${transactionTableData.length})`} key="transactions">
            <DataTable columns={transactionColumns} tableData={transactionTableData} isScroll={false} size="small" />
          </TabPane>

          {/* Wallet & Payments Tab */}
          <TabPane tab="Wallet & Payments" key="wallet">
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={12}>
                <Card
                  title="Wallet Information"
                  size="small"
                  style={{ borderRadius: '8px' }}
                  extra={<BankOutlined className="text-blue-600" />}
                >
                  <div className="space-y-4">
                    <Statistic
                      title="Current Balance"
                      value={vendorProfile?.wallet?.balance || 0}
                      prefix="₹"
                      precision={2}
                      valueStyle={{ color: '#52c41a', fontSize: '24px' }}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <Statistic
                        title="Total Earned"
                        value={vendorProfile?.wallet?.totalEarned || 0}
                        prefix="₹"
                        precision={2}
                        valueStyle={{ fontSize: '16px' }}
                      />
                      <Statistic
                        title="Total Withdrawn"
                        value={vendorProfile?.wallet?.totalWithdrawn || 0}
                        prefix="₹"
                        precision={2}
                        valueStyle={{ fontSize: '16px' }}
                      />
                    </div>
                  </div>
                </Card>
              </Col>

              <Col xs={24} lg={12}>
                <Card title="Payment Details" size="small" style={{ borderRadius: '8px' }}>
                  <Descriptions column={1} size="small">
                    <Descriptions.Item label="KYC Payment Status">
                      <Tag color={vendorProfile?.isKYCPaymentVerified ? 'green' : 'red'}>
                        {vendorProfile?.isKYCPaymentVerified ? 'Verified' : 'Pending'}
                      </Tag>
                    </Descriptions.Item>
                    <Descriptions.Item label="KYC Amount">₹{vendorProfile?.kycAmount || 0}</Descriptions.Item>
                    <Descriptions.Item label="Referral Rewards">
                      ₹{vendorProfile?.referralReward || 0}
                    </Descriptions.Item>
                    <Descriptions.Item label="Referred Users">
                      {vendorProfile?.referredUsers?.length || 0} users
                    </Descriptions.Item>
                  </Descriptions>
                </Card>
              </Col>
            </Row>
          </TabPane>

          <TabPane tab={`Ratings (${ratings?.length})`} key="ratings">
            <div className="grid grid-cols-4 gap-4 mt-4">
              {ratings?.map((rating) => (
                <RatingCard key={rating._id} rating={rating} />
              ))}
            </div>
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default VendorProfile;
