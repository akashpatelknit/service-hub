import React, { useEffect, useState } from 'react';
import {
  Card,
  Row,
  Col,
  Tabs,
  Tag,
  Rate,
  Button,
  Avatar,
  Statistic,
  Timeline,
  Progress,
  Badge,
  Divider,
  Space,
  Typography,
  Form,
  Input,
  InputNumber,
  Select,
  Switch,
  DatePicker,
  TimePicker,
  Modal,
  Table,
  Tooltip,
  notification,
} from 'antd';
import {
  MapPin,
  Clock,
  Star,
  Users,
  Calendar,
  Phone,
  Mail,
  Globe,
  CheckCircle,
  XCircle,
  AlertCircle,
  Edit,
  Save,
  Eye,
  Trash2,
  Plus,
} from 'lucide-react';
import { useGetVendorServiceById } from '../../hooks/queries/useService';
import { useParams } from 'react-router-dom';

const { Title, Text, Paragraph } = Typography;
const { TabPane } = Tabs;
const { Option } = Select;
const { TextArea } = Input;

export default function VendorServicePage() {
  const params = useParams();
  const serviceId = params.id;
  const { data, isLoading } = useGetVendorServiceById(serviceId);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const [serviceData, setServiceData] = useState({
    _id: '507f1f77bcf86cd799439011',
    serviceTemplate: {
      _id: '507f1f77bcf86cd799439012',
      name: 'Home AC Repair & Service',
      category: 'Home Services',
    },
    vendor: {
      _id: '507f1f77bcf86cd799439013',
      name: 'CoolAir Services',
      email: 'contact@coolair.com',
      phone: '+91 98765 43210',
      avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=CoolAir',
    },
    location: {
      type: 'Point',
      coordinates: [77.5946, 12.9716], // Bangalore coordinates
    },
    address: {
      street: '123 Service Lane',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
      postalCode: '560001',
      landmark: 'Near Central Mall',
      completeAddress: '123 Service Lane, Near Central Mall, Bangalore, Karnataka 560001',
    },
    serviceRadius: 15,
    pricing: {
      basePrice: 599,
      discountPrice: 499,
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
      holidays: [],
    },
    customIncluded: ['AC cleaning', 'Gas refill check', 'Filter replacement', 'Basic repair'],
    customExcluded: ['Major component replacement', 'Electrical rewiring'],
    vendorSupportedBrands: ['Samsung', 'LG', 'Voltas', 'Daikin', 'Blue Star'],
    customFaqs: [
      {
        question: 'Do you provide warranty?',
        answer: 'Yes, we provide 30 days warranty on our service work.',
        order: 1,
      },
      {
        question: 'What brands do you service?',
        answer: 'We service all major AC brands including Samsung, LG, Voltas, Daikin, and Blue Star.',
        order: 2,
      },
    ],
    ratings: {
      average: 4.2,
      totalCount: 156,
      distribution: {
        fiveStar: 82,
        fourStar: 45,
        threeStar: 18,
        twoStar: 7,
        oneStar: 4,
      },
    },
    status: 'approved',
    approval: {
      isApproved: true,
      approvedAt: new Date('2024-01-15'),
      approvedBy: { name: 'Admin User' },
    },
    bookingStats: {
      totalBookings: 234,
      completedBookings: 198,
      cancelledBookings: 12,
      averageResponseTime: 45,
    },
    coupons: [
      {
        code: 'FIRST50',
        discountType: 'fixed',
        discountValue: 50,
        validFrom: new Date('2024-01-01'),
        validTill: new Date('2024-12-31'),
        usageLimit: 100,
        usedCount: 23,
        isActive: true,
      },
    ],
    isActive: true,
    isFeatured: true,
    priority: 5,
    vendorNotes:
      'Experienced technician with 10+ years in AC servicing. Specializes in commercial and residential AC maintenance.',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-20'),
  });

  useEffect(() => {
    if (data) {
      setServiceData(data);
    }
  }, [data]);

  // Mock data based on the schema

  const getStatusColor = (status) => {
    const colors = {
      pending: 'orange',
      approved: 'green',
      rejected: 'red',
      suspended: 'volcano',
    };
    return colors[status] || 'default';
  };

  const handleSave = () => {
    notification.success({
      message: 'Service Updated',
      description: 'Vendor service details have been updated successfully.',
    });
    setIsEditing(false);
  };

  const workingHoursColumns = [
    {
      title: 'Day',
      dataIndex: 'day',
      key: 'day',
      render: (day) => <Text strong>{day}</Text>,
    },
    {
      title: 'Status',
      dataIndex: 'isAvailable',
      key: 'isAvailable',
      render: (available) => <Tag color={available ? 'green' : 'red'}>{available ? 'Available' : 'Closed'}</Tag>,
    },
    // {
    //   title: 'Hours',
    //   key: 'hours',
    //   render: (_, record) => (record.isAvailable ? `${record.start} - ${record.end}` : 'Closed'),
    // },
  ];

  const workingHoursData = Object.entries(serviceData.availability.workingHours).map(([day, hours]) => ({
    key: day,
    day: day.charAt(0).toUpperCase() + day.slice(1),
    ...hours,
  }));

  const couponColumns = [
    {
      title: 'Code',
      dataIndex: 'code',
      key: 'code',
      render: (code) => <Tag color="blue">{code}</Tag>,
    },
    {
      title: 'Discount',
      key: 'discount',
      render: (_, record) =>
        `${record.discountValue} ${record.discountType === 'percentage' ? '%' : record.discountType === 'fixed' ? 'INR' : ''}`,
    },
    {
      title: 'Usage',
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
      key: 'status',
      render: (active) => <Tag color={active ? 'green' : 'red'}>{active ? 'Active' : 'Inactive'}</Tag>,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="w-full mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Row justify="space-between" align="middle">
            <Col>
              <Title level={2} className="mb-2">
                {serviceData.serviceTemplate.name}
              </Title>
              <Space>
                <Tag color={getStatusColor(serviceData.status)}>{serviceData.status.toUpperCase()}</Tag>
                {serviceData.isFeatured && <Tag color="gold">FEATURED</Tag>}
                {serviceData.isActive && <Tag color="green">ACTIVE</Tag>}
              </Space>
            </Col>
            <Col>
              <Space>
                <Button
                  type="primary"
                  icon={isEditing ? <Save className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
                  onClick={isEditing ? handleSave : () => setIsEditing(true)}
                >
                  {isEditing ? 'Save Changes' : 'Edit Service'}
                </Button>
                {/* <Button icon={<Eye className="w-4 h-4" />}>Preview</Button> */}
              </Space>
            </Col>
          </Row>
        </div>

        {/* Main Content */}
        <Tabs activeKey={activeTab} onChange={setActiveTab} className="bg-white rounded-lg">
          <TabPane tab="Overview" key="overview">
            <div className="">
              <Row gutter={[24, 24]}>
                {/* Vendor Info */}
                <Col xs={24} lg={8}>
                  <Card title="Vendor Information" className="h-full">
                    <Space direction="vertical" className="w-full">
                      <div className="flex items-center space-x-3">
                        <Avatar size={64} src={serviceData.vendor.avatar} />
                        <div>
                          <Title level={4} className="mb-1">
                            {serviceData.vendor.name}
                          </Title>
                          <Text type="secondary">Service Provider</Text>
                        </div>
                      </div>
                      <Divider />
                      <Space direction="vertical" className="w-full">
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-gray-500" />
                          <Text>{serviceData.vendor.email}</Text>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-gray-500" />
                          <Text>{serviceData.vendor.phoneNumber}</Text>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <Text>{serviceData.address.completeAddress}</Text>
                        </div>
                      </Space>
                    </Space>
                  </Card>
                </Col>

                {/* Service Details */}
                <Col xs={24} lg={8}>
                  <Card title="Service Details" className="h-full">
                    <Space direction="vertical" className="w-full">
                      <div className="flex justify-between">
                        <Text strong>Base Price:</Text>
                        <div>
                          <Text delete type="secondary">
                            ₹{serviceData.pricing.basePrice}
                          </Text>
                          <Text strong className="ml-2 text-green-600">
                            ₹{serviceData.pricing.discountPrice}
                          </Text>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <Text strong>Duration:</Text>
                        <Text>
                          {serviceData.duration.estimated} {serviceData.duration.unit}
                        </Text>
                      </div>
                      <div className="flex justify-between">
                        <Text strong>Service Radius:</Text>
                        <Text>{serviceData.serviceRadius} km</Text>
                      </div>
                      <div className="flex justify-between">
                        <Text strong>Tax Included:</Text>
                        <Text>{serviceData.pricing.taxIncluded ? 'Yes' : 'No'}</Text>
                      </div>
                      <Divider />
                      <div>
                        <Text strong className="block mb-2">
                          Supported Brands:
                        </Text>
                        <Space wrap>
                          {serviceData.vendorSupportedBrands.map((brand, index) => (
                            <Tag key={index} color="blue">
                              {brand}
                            </Tag>
                          ))}
                        </Space>
                      </div>
                    </Space>
                  </Card>
                </Col>

                {/* Rating & Stats */}
                <Col xs={24} lg={8}>
                  <Card title="Performance" className="h-full">
                    <Space direction="vertical" className="w-full">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-yellow-500 mb-2">{serviceData.ratings.average}</div>
                        <Rate disabled value={serviceData.ratings.average} />
                        <Text type="secondary" className="block mt-1">
                          Based on {serviceData.ratings.totalCount} reviews
                        </Text>
                      </div>
                      <Divider />
                      <Row gutter={16}>
                        <Col span={12}>
                          <Statistic
                            title="Total Bookings"
                            value={serviceData.bookingStats.totalBookings}
                            valueStyle={{ color: '#1890ff' }}
                          />
                        </Col>
                        <Col span={12}>
                          <Statistic
                            title="Completed"
                            value={serviceData.bookingStats.completedBookings}
                            valueStyle={{ color: '#52c41a' }}
                          />
                        </Col>
                      </Row>
                      <div>
                        <Text strong>Success Rate: </Text>
                        <Text className="text-green-600">
                          {Math.round(
                            (serviceData.bookingStats.completedBookings / serviceData.bookingStats.totalBookings) * 100
                          )}
                          %
                        </Text>
                      </div>
                    </Space>
                  </Card>
                </Col>
              </Row>

              {/* Additional Details */}
              <Row gutter={[24, 24]} className="mt-6">
                <Col xs={24} lg={12}>
                  <Card title="What's Included">
                    <Space direction="vertical" className="w-full">
                      {serviceData.customIncluded.map((item, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <Text>{item}</Text>
                        </div>
                      ))}
                    </Space>
                  </Card>
                </Col>
                <Col xs={24} lg={12}>
                  <Card title="What's Excluded">
                    <Space direction="vertical" className="w-full">
                      {serviceData.customExcluded.map((item, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <XCircle className="w-4 h-4 text-red-500" />
                          <Text>{item}</Text>
                        </div>
                      ))}
                    </Space>
                  </Card>
                </Col>
              </Row>
            </div>
          </TabPane>

          <TabPane tab="Availability" key="availability">
            <div className="p-6">
              <Row gutter={[24, 24]}>
                <Col xs={24} lg={16}>
                  <Card title="Working Hours">
                    <Table
                      dataSource={workingHoursData}
                      columns={workingHoursColumns}
                      pagination={false}
                      size="middle"
                    />
                  </Card>
                </Col>
                <Col xs={24} lg={8}>
                  <Card title="Availability Status">
                    <Space direction="vertical" className="w-full">
                      <div className="flex justify-between items-center">
                        <Text strong>Currently Available:</Text>
                        <Badge
                          status={serviceData.availability.isAvailable ? 'success' : 'error'}
                          text={serviceData.availability.isAvailable ? 'Yes' : 'No'}
                        />
                      </div>
                      <Divider />
                      <div>
                        <Text strong className="block mb-2">
                          Service Coverage:
                        </Text>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-blue-500" />
                          <Text>
                            {serviceData.address.city}, {serviceData.address.state}
                          </Text>
                        </div>
                        <Text type="secondary" className="block mt-1">
                          Within {serviceData.serviceRadius} km radius
                        </Text>
                      </div>
                    </Space>
                  </Card>
                </Col>
              </Row>
            </div>
          </TabPane>

          <TabPane tab="Coupons & Offers" key="coupons">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <Title level={4}>Active Coupons</Title>
                <Button type="primary" icon={<Plus className="w-4 h-4" />}>
                  Add Coupon
                </Button>
              </div>
              <Table dataSource={serviceData.coupons} columns={couponColumns} pagination={false} />
            </div>
          </TabPane>

          <TabPane tab="FAQs" key="faqs">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <Title level={4}>Frequently Asked Questions</Title>
                <Button type="primary" icon={<Plus className="w-4 h-4" />}>
                  Add FAQ
                </Button>
              </div>
              <Space direction="vertical" className="w-full" size="large">
                {serviceData.customFaqs.map((faq, index) => (
                  <Card key={index} size="small">
                    <Title level={5} className="mb-2">
                      {faq.question}
                    </Title>
                    <Paragraph>{faq.answer}</Paragraph>
                  </Card>
                ))}
              </Space>
            </div>
          </TabPane>

          <TabPane tab="Reviews" key="reviews">
            <div className="p-6">
              <Row gutter={[24, 24]}>
                <Col xs={24} lg={8}>
                  <Card title="Rating Distribution">
                    <Space direction="vertical" className="w-full">
                      {[5, 4, 3, 2, 1].map((star) => (
                        <div key={star} className="flex items-center space-x-2">
                          <Text>{star}</Text>
                          <Star className="w-4 h-4 text-yellow-500" />
                          <Progress
                            percent={
                              (serviceData.ratings.distribution[
                                `${star === 1 ? 'one' : star === 2 ? 'two' : star === 3 ? 'three' : star === 4 ? 'four' : 'five'}Star`
                              ] /
                                serviceData.ratings.totalCount) *
                              100
                            }
                            showInfo={false}
                            className="flex-1"
                          />
                          <Text type="secondary">
                            {
                              serviceData.ratings.distribution[
                                `${star === 1 ? 'one' : star === 2 ? 'two' : star === 3 ? 'three' : star === 4 ? 'four' : 'five'}Star`
                              ]
                            }
                          </Text>
                        </div>
                      ))}
                    </Space>
                  </Card>
                </Col>
                <Col xs={24} lg={16}>
                  <Card title="Recent Reviews">
                    <Text type="secondary">
                      No reviews to display. Reviews will appear here once customers start rating this service.
                    </Text>
                  </Card>
                </Col>
              </Row>
            </div>
          </TabPane>

          <TabPane tab="Settings" key="settings">
            <div className="p-6">
              <Row gutter={[24, 24]}>
                <Col xs={24} lg={12}>
                  <Card title="Service Settings">
                    <div className="space-y-4">
                      <div>
                        <Text strong className="block mb-2">
                          Service Status
                        </Text>
                        <Select value={serviceData.status} style={{ width: '100%' }}>
                          <Option value="pending">Pending</Option>
                          <Option value="approved">Approved</Option>
                          <Option value="rejected">Rejected</Option>
                          <Option value="suspended">Suspended</Option>
                        </Select>
                      </div>
                      <div>
                        <Text strong className="block mb-2">
                          Priority
                        </Text>
                        <InputNumber min={0} max={10} value={serviceData.priority} style={{ width: '100%' }} />
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <Switch checked={serviceData.isActive} />
                          <Text>Active</Text>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch checked={serviceData.isFeatured} />
                          <Text>Featured</Text>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Col>
                <Col xs={24} lg={12}>
                  <Card title="Vendor Notes">
                    <div>
                      <TextArea
                        rows={6}
                        value={serviceData.vendorNotes}
                        placeholder="Add notes about this service..."
                        maxLength={500}
                        showCount
                      />
                    </div>
                    {/* <div className="mt-4">
                      <Text type="secondary">
                        Created: {serviceData?.createdAt ? serviceData?.createdAt.toLocaleDateString() : ''}
                      </Text>
                      <br />
                      <Text type="secondary">Last Updated: {serviceData.updatedAt.toLocaleDateString()}</Text>
                    </div> */}
                  </Card>
                </Col>
              </Row>
            </div>
          </TabPane>
        </Tabs>
      </div>
    </div>
  );
}
