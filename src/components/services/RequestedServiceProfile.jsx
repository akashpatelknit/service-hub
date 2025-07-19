import React, { useState } from 'react';
import {
  Card,
  Descriptions,
  Badge,
  Table,
  Tabs,
  Tag,
  Rate,
  Progress,
  Button,
  Space,
  Statistic,
  Row,
  Col,
  Timeline,
  List,
  Avatar,
  Tooltip,
  Switch,
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  InputNumber,
  Divider,
  Alert,
} from 'antd';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
  StopOutlined,
  EditOutlined,
  EyeOutlined,
  StarOutlined,
  // MapPinOutlined,
  DollarOutlined,
  CalendarOutlined,
  UserOutlined,
  TagOutlined,
  QuestionCircleOutlined,
  BarChartOutlined,
} from '@ant-design/icons';

const { TabPane } = Tabs;
const { Option } = Select;
const { TextArea } = Input;

const RequestedServiceProfile = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  // Sample data - in real app, this would come from props or API
  const vendorService = {
    _id: '64f5b8c1e4b0a1b2c3d4e5f6',
    serviceTemplate: {
      _id: '64f5b8c1e4b0a1b2c3d4e5f7',
      name: 'AC Repair Service',
      category: 'Home Services',
    },
    vendor: {
      _id: '64f5b8c1e4b0a1b2c3d4e5f8',
      name: 'TechFix Solutions',
      email: 'contact@techfix.com',
      phone: '+91 9876543210',
    },
    location: {
      type: 'Point',
      coordinates: [77.5946, 12.9716],
    },
    address: {
      street: '123 MG Road',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
      postalCode: '560001',
      landmark: 'Near Metro Station',
      completeAddress: '123 MG Road, Near Metro Station, Bangalore, Karnataka 560001',
    },
    serviceRadius: 15,
    pricing: {
      basePrice: 500,
      discountPrice: 450,
      currency: 'INR',
      taxIncluded: false,
    },
    duration: {
      estimated: 120,
      unit: 'minutes',
    },
    availability: {
      isAvailable: true,
      workingHours: {
        monday: { start: '09:00', end: '18:00', isAvailable: true },
        tuesday: { start: '09:00', end: '18:00', isAvailable: true },
        wednesday: { start: '09:00', end: '18:00', isAvailable: true },
        thursday: { start: '09:00', end: '18:00', isAvailable: true },
        friday: { start: '09:00', end: '18:00', isAvailable: true },
        saturday: { start: '10:00', end: '16:00', isAvailable: true },
        sunday: { start: '', end: '', isAvailable: false },
      },
      holidays: [
        { date: new Date('2024-01-01'), reason: 'New Year' },
        { date: new Date('2024-01-26'), reason: 'Republic Day' },
      ],
    },
    customIncluded: ['Free diagnosis', 'Gas refill', 'Basic cleaning'],
    customExcluded: ['Spare parts', 'Major repairs'],
    vendorSupportedBrands: ['LG', 'Samsung', 'Daikin', 'Carrier'],
    customFaqs: [
      {
        question: 'Do you provide warranty?',
        answer: 'Yes, we provide 30 days warranty on all repairs.',
        order: 1,
      },
      {
        question: 'What are the charges for spare parts?',
        answer: 'Spare parts are charged separately at market rates.',
        order: 2,
      },
    ],
    ratings: {
      average: 4.2,
      totalCount: 156,
      distribution: {
        fiveStar: 65,
        fourStar: 45,
        threeStar: 30,
        twoStar: 10,
        oneStar: 6,
      },
    },
    reviews: [
      {
        _id: '1',
        user: 'John Doe',
        rating: 5,
        comment: 'Excellent service, very professional',
        date: '2024-01-15',
      },
      {
        _id: '2',
        user: 'Jane Smith',
        rating: 4,
        comment: 'Good work, but took longer than expected',
        date: '2024-01-10',
      },
    ],
    status: 'approved',
    approval: {
      approvedBy: { name: 'Admin User', _id: '64f5b8c1e4b0a1b2c3d4e5f9' },
      approvedAt: new Date('2024-01-01'),
      isApproved: true,
      adminNotes: 'All documentation verified',
    },
    bookingStats: {
      totalBookings: 156,
      completedBookings: 145,
      cancelledBookings: 11,
      averageResponseTime: 15,
    },
    coupons: [
      {
        code: 'FIRST20',
        discountType: 'percentage',
        discountValue: 20,
        maxDiscount: 100,
        minOrderValue: 300,
        validFrom: new Date('2024-01-01'),
        validTill: new Date('2024-12-31'),
        usageLimit: 100,
        usedCount: 45,
        isActive: true,
      },
    ],
    isActive: true,
    isFeatured: true,
    isDeleted: false,
    priority: 5,
    vendorNotes: 'Specialized in premium AC brands with 10+ years experience',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { status: 'processing', text: 'Pending' },
      approved: { status: 'success', text: 'Approved' },
      rejected: { status: 'error', text: 'Rejected' },
      suspended: { status: 'warning', text: 'Suspended' },
    };
    return <Badge {...statusConfig[status]} />;
  };

  const workingHoursColumns = [
    {
      title: 'Day',
      dataIndex: 'day',
      key: 'day',
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: 'Available',
      dataIndex: 'isAvailable',
      key: 'isAvailable',
      render: (available) => <Switch checked={available} disabled size="small" />,
    },
    {
      title: 'Hours',
      dataIndex: 'hours',
      key: 'hours',
      render: (hours, record) => (record.isAvailable ? `${hours.start} - ${hours.end}` : 'Closed'),
    },
  ];

  const workingHoursData = Object.entries(vendorService.availability.workingHours).map(([day, hours]) => ({
    key: day,
    day: day.charAt(0).toUpperCase() + day.slice(1),
    isAvailable: hours.isAvailable,
    hours: hours,
  }));

  const reviewColumns = [
    {
      title: 'User',
      dataIndex: 'user',
      key: 'user',
      render: (user) => (
        <Space>
          <Avatar icon={<UserOutlined />} />
          {user}
        </Space>
      ),
    },
    {
      title: 'Rating',
      dataIndex: 'rating',
      key: 'rating',
      render: (rating) => <Rate disabled value={rating} />,
    },
    {
      title: 'Comment',
      dataIndex: 'comment',
      key: 'comment',
      ellipsis: true,
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
    },
  ];

  const couponColumns = [
    {
      title: 'Code',
      dataIndex: 'code',
      key: 'code',
      render: (code) => <Tag color="blue">{code}</Tag>,
    },
    {
      title: 'Type',
      dataIndex: 'discountType',
      key: 'discountType',
      render: (type) => <Tag color={type === 'percentage' ? 'green' : 'orange'}>{type}</Tag>,
    },
    {
      title: 'Value',
      dataIndex: 'discountValue',
      key: 'discountValue',
      render: (value, record) => `${value}${record.discountType === 'percentage' ? '%' : ' INR'}`,
    },
    {
      title: 'Usage',
      dataIndex: 'usage',
      key: 'usage',
      render: (_, record) => (
        <Progress
          percent={(record.usedCount / record.usageLimit) * 100}
          size="small"
          format={() => `${record.usedCount}/${record.usageLimit}`}
        />
      ),
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (active) => <Badge status={active ? 'success' : 'error'} text={active ? 'Active' : 'Inactive'} />,
    },
  ];

  const ratingDistribution = [
    { star: 5, count: vendorService.ratings.distribution.fiveStar },
    { star: 4, count: vendorService.ratings.distribution.fourStar },
    { star: 3, count: vendorService.ratings.distribution.threeStar },
    { star: 2, count: vendorService.ratings.distribution.twoStar },
    { star: 1, count: vendorService.ratings.distribution.oneStar },
  ];

  return (
    <div>
      <Card
        title={
          <Space>
            <span>Vendor Service Details</span>
            {getStatusBadge(vendorService.status)}
          </Space>
        }
        extra={
          <Space>
            <Button type="primary" icon={<EditOutlined />} onClick={() => setEditModalVisible(true)}>
              Edit
            </Button>
            <Button icon={<EyeOutlined />}>View Public</Button>
          </Space>
        }
      >
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          <TabPane tab="Overview" key="overview">
            <Row gutter={[16, 16]}>
              <Col span={24}>
                <Card size="small" title="Basic Information">
                  <Descriptions column={3} bordered>
                    <Descriptions.Item label="Service Template">
                      <Tag color="blue">{vendorService.serviceTemplate.name}</Tag>
                    </Descriptions.Item>
                    <Descriptions.Item label="Vendor">
                      <Space direction="vertical" size="small">
                        <span>{vendorService.vendor.name}</span>
                        <span style={{ color: '#666' }}>{vendorService.vendor.email}</span>
                        <span style={{ color: '#666' }}>{vendorService.vendor.phone}</span>
                      </Space>
                    </Descriptions.Item>
                    <Descriptions.Item label="Status">{getStatusBadge(vendorService.status)}</Descriptions.Item>
                    <Descriptions.Item label="Service Radius">{vendorService.serviceRadius} km</Descriptions.Item>
                    <Descriptions.Item label="Priority">
                      <Tag color="purple">{vendorService.priority}</Tag>
                    </Descriptions.Item>
                    <Descriptions.Item label="Flags">
                      <Space>
                        <Tag color={vendorService.isActive ? 'green' : 'red'}>
                          {vendorService.isActive ? 'Active' : 'Inactive'}
                        </Tag>
                        {vendorService.isFeatured && <Tag color="gold">Featured</Tag>}
                        {vendorService.isDeleted && <Tag color="red">Deleted</Tag>}
                      </Space>
                    </Descriptions.Item>
                  </Descriptions>
                </Card>
              </Col>

              <Col span={12}>
                <Card size="small" title={<>Location & Address</>}>
                  <Descriptions column={1} size="small">
                    <Descriptions.Item label="Complete Address">
                      {vendorService.address.completeAddress}
                    </Descriptions.Item>
                    <Descriptions.Item label="City">{vendorService.address.city}</Descriptions.Item>
                    <Descriptions.Item label="State">{vendorService.address.state}</Descriptions.Item>
                    <Descriptions.Item label="Country">{vendorService.address.country}</Descriptions.Item>
                    <Descriptions.Item label="Postal Code">{vendorService.address.postalCode}</Descriptions.Item>
                    <Descriptions.Item label="Coordinates">
                      {vendorService.location.coordinates[1]}, {vendorService.location.coordinates[0]}
                    </Descriptions.Item>
                  </Descriptions>
                </Card>
              </Col>

              <Col span={12}>
                <Card
                  size="small"
                  title={
                    <>
                      <DollarOutlined /> Pricing & Duration
                    </>
                  }
                >
                  <Descriptions column={1} size="small">
                    <Descriptions.Item label="Base Price">₹{vendorService.pricing.basePrice}</Descriptions.Item>
                    <Descriptions.Item label="Discount Price">₹{vendorService.pricing.discountPrice}</Descriptions.Item>
                    <Descriptions.Item label="Currency">{vendorService.pricing.currency}</Descriptions.Item>
                    <Descriptions.Item label="Tax Included">
                      {vendorService.pricing.taxIncluded ? 'Yes' : 'No'}
                    </Descriptions.Item>
                    <Descriptions.Item label="Estimated Duration">
                      {vendorService.duration.estimated} {vendorService.duration.unit}
                    </Descriptions.Item>
                  </Descriptions>
                </Card>
              </Col>

              <Col span={24}>
                <Card size="small" title="Service Details">
                  <Row gutter={16}>
                    <Col span={8}>
                      <h4>Included Services</h4>
                      <List
                        size="small"
                        dataSource={vendorService.customIncluded}
                        renderItem={(item) => (
                          <List.Item>
                            <Tag color="green" icon={<CheckCircleOutlined />}>
                              {item}
                            </Tag>
                          </List.Item>
                        )}
                      />
                    </Col>
                    <Col span={8}>
                      <h4>Excluded Services</h4>
                      <List
                        size="small"
                        dataSource={vendorService.customExcluded}
                        renderItem={(item) => (
                          <List.Item>
                            <Tag color="red" icon={<CloseCircleOutlined />}>
                              {item}
                            </Tag>
                          </List.Item>
                        )}
                      />
                    </Col>
                    <Col span={8}>
                      <h4>Supported Brands</h4>
                      <List
                        size="small"
                        dataSource={vendorService.vendorSupportedBrands}
                        renderItem={(item) => (
                          <List.Item>
                            <Tag color="blue">{item}</Tag>
                          </List.Item>
                        )}
                      />
                    </Col>
                  </Row>
                </Card>
              </Col>
            </Row>
          </TabPane>

          <TabPane tab="Availability" key="availability">
            <Row gutter={[16, 16]}>
              <Col span={16}>
                <Card
                  title={
                    <>
                      <CalendarOutlined /> Working Hours
                    </>
                  }
                >
                  <Table columns={workingHoursColumns} dataSource={workingHoursData} pagination={false} size="small" />
                </Card>
              </Col>
              <Col span={8}>
                <Card title="Availability Status">
                  <Statistic
                    title="Currently Available"
                    value={vendorService.availability.isAvailable ? 'Yes' : 'No'}
                    valueStyle={{ color: vendorService.availability.isAvailable ? '#3f8600' : '#cf1322' }}
                  />
                  <Divider />
                  <h4>Upcoming Holidays</h4>
                  <Timeline size="small">
                    {vendorService.availability.holidays.map((holiday, index) => (
                      <Timeline.Item key={index} dot={<CalendarOutlined />}>
                        <div>{holiday.date.toDateString()}</div>
                        <div style={{ color: '#666' }}>{holiday.reason}</div>
                      </Timeline.Item>
                    ))}
                  </Timeline>
                </Card>
              </Col>
            </Row>
          </TabPane>

          <TabPane tab="Ratings & Reviews" key="ratings">
            <Row gutter={[16, 16]}>
              <Col span={8}>
                <Card title="Rating Summary">
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '48px', fontWeight: 'bold', color: '#1890ff' }}>
                      {vendorService.ratings.average}
                    </div>
                    <Rate disabled value={vendorService.ratings.average} />
                    <div style={{ marginTop: '8px', color: '#666' }}>
                      Based on {vendorService.ratings.totalCount} reviews
                    </div>
                  </div>
                  <Divider />
                  <div>
                    {ratingDistribution.map((item) => (
                      <div key={item.star} style={{ marginBottom: '8px' }}>
                        <Row align="middle">
                          <Col span={4}>
                            <Rate disabled value={item.star} count={1} />
                            <span style={{ marginLeft: '4px' }}>{item.star}</span>
                          </Col>
                          <Col span={16}>
                            <Progress
                              percent={(item.count / vendorService.ratings.totalCount) * 100}
                              showInfo={false}
                              size="small"
                            />
                          </Col>
                          <Col span={4} style={{ textAlign: 'right' }}>
                            {item.count}
                          </Col>
                        </Row>
                      </div>
                    ))}
                  </div>
                </Card>
              </Col>
              <Col span={16}>
                <Card title="Recent Reviews">
                  <Table
                    columns={reviewColumns}
                    dataSource={vendorService.reviews}
                    pagination={{ pageSize: 5 }}
                    size="small"
                  />
                </Card>
              </Col>
            </Row>
          </TabPane>

          <TabPane tab="Booking Stats" key="stats">
            <Row gutter={[16, 16]}>
              <Col span={6}>
                <Card>
                  <Statistic
                    title="Total Bookings"
                    value={vendorService.bookingStats.totalBookings}
                    prefix={<BarChartOutlined />}
                    valueStyle={{ color: '#1890ff' }}
                  />
                </Card>
              </Col>
              <Col span={6}>
                <Card>
                  <Statistic
                    title="Completed"
                    value={vendorService.bookingStats.completedBookings}
                    prefix={<CheckCircleOutlined />}
                    valueStyle={{ color: '#3f8600' }}
                  />
                </Card>
              </Col>
              <Col span={6}>
                <Card>
                  <Statistic
                    title="Cancelled"
                    value={vendorService.bookingStats.cancelledBookings}
                    prefix={<CloseCircleOutlined />}
                    valueStyle={{ color: '#cf1322' }}
                  />
                </Card>
              </Col>
              <Col span={6}>
                <Card>
                  <Statistic
                    title="Avg Response Time"
                    value={vendorService.bookingStats.averageResponseTime}
                    suffix="min"
                    prefix={<ClockCircleOutlined />}
                    valueStyle={{ color: '#722ed1' }}
                  />
                </Card>
              </Col>
              <Col span={12}>
                <Card title="Completion Rate">
                  <Progress
                    type="circle"
                    percent={Math.round(
                      (vendorService.bookingStats.completedBookings / vendorService.bookingStats.totalBookings) * 100
                    )}
                    format={(percent) => `${percent}%`}
                    size={120}
                  />
                </Card>
              </Col>
              <Col span={12}>
                <Card title="Cancellation Rate">
                  <Progress
                    type="circle"
                    percent={Math.round(
                      (vendorService.bookingStats.cancelledBookings / vendorService.bookingStats.totalBookings) * 100
                    )}
                    format={(percent) => `${percent}%`}
                    size={120}
                    strokeColor="#ff4d4f"
                  />
                </Card>
              </Col>
            </Row>
          </TabPane>

          <TabPane tab="Coupons" key="coupons">
            <Card
              title={
                <>
                  <TagOutlined /> Active Coupons
                </>
              }
            >
              <Table columns={couponColumns} dataSource={vendorService.coupons} pagination={false} size="small" />
            </Card>
          </TabPane>

          <TabPane tab="FAQs" key="faqs">
            <Card
              title={
                <>
                  <QuestionCircleOutlined /> Custom FAQs
                </>
              }
            >
              <List
                dataSource={vendorService.customFaqs}
                renderItem={(item, index) => (
                  <List.Item>
                    <Card size="small" style={{ width: '100%' }}>
                      <h4>
                        Q{index + 1}: {item.question}
                      </h4>
                      <p>{item.answer}</p>
                    </Card>
                  </List.Item>
                )}
              />
            </Card>
          </TabPane>

          <TabPane tab="Approval" key="approval">
            <Card title="Approval Information">
              <Descriptions column={2} bordered>
                <Descriptions.Item label="Approval Status">
                  <Badge
                    status={vendorService.approval.isApproved ? 'success' : 'error'}
                    text={vendorService.approval.isApproved ? 'Approved' : 'Not Approved'}
                  />
                </Descriptions.Item>
                <Descriptions.Item label="Approved By">
                  {vendorService.approval.approvedBy?.name || 'N/A'}
                </Descriptions.Item>
                <Descriptions.Item label="Approved At">
                  {vendorService.approval.approvedAt?.toLocaleString() || 'N/A'}
                </Descriptions.Item>
                <Descriptions.Item label="Admin Notes">
                  {vendorService.approval.adminNotes || 'No notes'}
                </Descriptions.Item>
              </Descriptions>
              {vendorService.approval.rejectionReason && (
                <Alert
                  type="error"
                  message="Rejection Reason"
                  description={vendorService.approval.rejectionReason}
                  style={{ marginTop: '16px' }}
                />
              )}
            </Card>
          </TabPane>
        </Tabs>
      </Card>

      <Modal
        title="Edit Vendor Service"
        visible={editModalVisible}
        onCancel={() => setEditModalVisible(false)}
        width={800}
        footer={[
          <Button key="cancel" onClick={() => setEditModalVisible(false)}>
            Cancel
          </Button>,
          <Button key="save" type="primary">
            Save Changes
          </Button>,
        ]}
      >
        <div style={{ padding: '16px 0' }}>
          <Row gutter={16}>
            <Col span={12}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px' }}>Status</label>
                <Select defaultValue={vendorService.status} style={{ width: '100%' }}>
                  <Option value="pending">Pending</Option>
                  <Option value="approved">Approved</Option>
                  <Option value="rejected">Rejected</Option>
                  <Option value="suspended">Suspended</Option>
                </Select>
              </div>
            </Col>
            <Col span={12}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px' }}>Priority</label>
                <InputNumber min={0} max={10} defaultValue={vendorService.priority} style={{ width: '100%' }} />
              </div>
            </Col>
            <Col span={24}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px' }}>Admin Notes</label>
                <TextArea rows={4} defaultValue={vendorService.approval.adminNotes} />
              </div>
            </Col>
          </Row>
        </div>
      </Modal>
    </div>
  );
};

export default RequestedServiceProfile;
