import React, { useEffect } from 'react';
import {
  Form,
  Input,
  Select,
  Switch,
  DatePicker,
  InputNumber,
  Card,
  Row,
  Col,
  Button,
  Space,
  Divider,
  Typography,
  Tag,
  Tooltip,
  Alert,
  Progress,
} from 'antd';
import {
  SaveOutlined,
  ReloadOutlined,
  EyeOutlined,
  InfoCircleOutlined,
  CalendarOutlined,
  UserOutlined,
  ShopOutlined,
  DollarOutlined,
  CreditCardOutlined,
  GiftOutlined,
  BarChartOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  StopOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';

const { TextArea } = Input;
const { Option } = Select;
const { Title, Text } = Typography;

const MembershipForm = ({
  initialValues = {},
  onSubmit,
  loading = false,
  mode = 'create', // 'create' or 'edit'
  onCancel,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (mode === 'edit' && initialValues) {
      const formValues = {
        ...initialValues,
        startDate: initialValues.startDate ? dayjs(initialValues.startDate) : dayjs(),
        endDate: initialValues.endDate ? dayjs(initialValues.endDate) : null,
        memberId: initialValues.memberId?._id || initialValues.memberId,
        planId: initialValues.planId?._id || initialValues.planId,
      };
      form.setFieldsValue(formValues);
    }
  }, [initialValues, mode, form]);

  const handleSubmit = async (values) => {
    try {
      const formattedValues = {
        ...values,
        startDate: values.startDate?.toISOString(),
        endDate: values.endDate?.toISOString(),
      };

      await onSubmit(formattedValues);
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const handleReset = () => {
    form.resetFields();
  };

  const handlePreview = () => {
    const values = form.getFieldsValue();
    console.log('Preview values:', values);
    // Implement preview logic
  };

  const memberTypeOptions = [
    { value: 'User', label: 'User', icon: <UserOutlined />, color: 'green' },
    { value: 'Vendor', label: 'Vendor', icon: <ShopOutlined />, color: 'blue' },
  ];

  const statusOptions = [
    { value: 'ACTIVE', label: 'Active', icon: <CheckCircleOutlined />, color: 'green' },
    { value: 'EXPIRED', label: 'Expired', icon: <ExclamationCircleOutlined />, color: 'red' },
    { value: 'CANCELLED', label: 'Cancelled', icon: <StopOutlined />, color: 'default' },
    { value: 'PENDING', label: 'Pending', icon: <ClockCircleOutlined />, color: 'orange' },
  ];

  const paymentMethodOptions = [
    { value: 'CARD', label: 'Credit/Debit Card', icon: <CreditCardOutlined />, color: 'blue' },
    { value: 'WALLET', label: 'Digital Wallet', icon: <DollarOutlined />, color: 'purple' },
    { value: 'UPI', label: 'UPI', icon: <DollarOutlined />, color: 'green' },
    { value: 'CASH', label: 'Cash', icon: <DollarOutlined />, color: 'orange' },
    { value: 'FREE', label: 'Free', icon: <GiftOutlined />, color: 'default' },
  ];

  // Mock data - In real app, these would come from API calls
  const mockUsers = [
    { _id: '1', name: 'John Doe', email: 'john@example.com' },
    { _id: '2', name: 'Jane Smith', email: 'jane@example.com' },
    { _id: '3', name: 'Mike Johnson', email: 'mike@example.com' },
    { _id: '4', name: 'Sarah Wilson', email: 'sarah@example.com' },
    { _id: '5', name: 'David Brown', email: 'david@example.com' },
  ];

  const mockVendors = [
    { _id: '1', businessName: 'TechStore India', email: 'contact@techstore.com' },
    { _id: '2', businessName: 'ElectroMart', email: 'sales@electromart.com' },
    { _id: '3', businessName: 'GadgetWorld', email: 'info@gadgetworld.com' },
    { _id: '4', businessName: 'Digital Hub', email: 'support@digitalhub.com' },
    { _id: '5', businessName: 'Smart Solutions', email: 'hello@smartsolutions.com' },
  ];

  const mockMembershipPlans = [
    { _id: '1', name: 'Basic Plan', price: 299, durationInDays: 30, description: 'Basic features for individuals' },
    {
      _id: '2',
      name: 'Premium Plan',
      price: 599,
      durationInDays: 90,
      description: 'Advanced features for professionals',
    },
    {
      _id: '3',
      name: 'Enterprise Plan',
      price: 1299,
      durationInDays: 365,
      description: 'Full features for businesses',
    },
    { _id: '4', name: 'Free Trial', price: 0, durationInDays: 7, description: '7-day free trial' },
  ];

  const calculateEndDate = (startDate, planId) => {
    if (!startDate || !planId) return null;
    const plan = mockMembershipPlans.find((p) => p._id === planId);
    if (!plan) return null;
    return dayjs(startDate).add(plan.durationInDays, 'days');
  };

  const getDaysRemaining = (endDate) => {
    if (!endDate) return 0;
    const today = dayjs();
    const end = dayjs(endDate);
    const diffDays = end.diff(today, 'days');
    return diffDays > 0 ? diffDays : 0;
  };

  const getProgressPercentage = (startDate, endDate) => {
    if (!startDate || !endDate) return 0;
    const start = dayjs(startDate);
    const end = dayjs(endDate);
    const today = dayjs();

    const totalDays = end.diff(start, 'days');
    const elapsedDays = today.diff(start, 'days');

    if (elapsedDays <= 0) return 0;
    if (elapsedDays >= totalDays) return 100;

    return Math.round((elapsedDays / totalDays) * 100);
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      size="middle"
      initialValues={{
        memberType: 'User',
        status: 'ACTIVE',
        autoRenew: false,
        startDate: dayjs(),
        paymentDetails: {
          paymentMethod: 'FREE',
          amountPaid: 0,
        },
      }}
    >
      <Row gutter={[16, 0]}>
        {/* Member Information */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <UserOutlined />
                Member Information
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="memberType"
                  label="Member Type"
                  rules={[{ required: true, message: 'Please select member type' }]}
                >
                  <Select placeholder="Select member type">
                    {memberTypeOptions.map((option) => (
                      <Option key={option.value} value={option.value}>
                        <Space>
                          <span style={{ color: option.color }}>{option.icon}</span>
                          {option.label}
                        </Space>
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item dependencies={['memberType']}>
                  {({ getFieldValue }) => {
                    const memberType = getFieldValue('memberType');
                    const members = memberType === 'Vendor' ? mockVendors : mockUsers;

                    return (
                      <Form.Item
                        name="memberId"
                        label={`Select ${memberType}`}
                        rules={[{ required: true, message: `Please select a ${memberType?.toLowerCase()}` }]}
                      >
                        <Select
                          placeholder={`Search and select ${memberType?.toLowerCase()}`}
                          showSearch
                          allowClear
                          filterOption={(input, option) =>
                            option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                          }
                        >
                          {members.map((member) => (
                            <Option key={member._id} value={member._id}>
                              <div>
                                <div>{member.name || member.businessName}</div>
                                <Text className="text-xs text-gray-500">{member.email}</Text>
                              </div>
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>
                    );
                  }}
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Membership Plan */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <GiftOutlined />
                Membership Plan
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col span={24}>
                <Form.Item
                  name="planId"
                  label="Membership Plan"
                  rules={[{ required: true, message: 'Please select a membership plan' }]}
                >
                  <Select
                    placeholder="Select membership plan"
                    onChange={(planId) => {
                      const startDate = form.getFieldValue('startDate');
                      if (startDate && planId) {
                        const endDate = calculateEndDate(startDate, planId);
                        form.setFieldValue('endDate', endDate);
                      }
                    }}
                  >
                    {mockMembershipPlans.map((plan) => (
                      <Option key={plan._id} value={plan._id}>
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="font-medium">{plan.name}</div>
                            <Text className="text-xs text-gray-500">{plan.description}</Text>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-green-600">₹{plan.price}</div>
                            <Text className="text-xs text-gray-500">{plan.durationInDays} days</Text>
                          </div>
                        </div>
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Duration & Status */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <CalendarOutlined />
                Duration & Status
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={8}>
                <Form.Item
                  name="startDate"
                  label="Start Date"
                  rules={[{ required: true, message: 'Please select start date' }]}
                >
                  <DatePicker
                    style={{ width: '100%' }}
                    placeholder="Select start date"
                    showTime
                    onChange={(startDate) => {
                      const planId = form.getFieldValue('planId');
                      if (startDate && planId) {
                        const endDate = calculateEndDate(startDate, planId);
                        form.setFieldValue('endDate', endDate);
                      }
                    }}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item
                  name="endDate"
                  label="End Date"
                  rules={[
                    { required: true, message: 'Please select end date' },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        const startDate = getFieldValue('startDate');
                        if (value && startDate && value.isBefore(startDate)) {
                          return Promise.reject('End date must be after start date');
                        }
                        return Promise.resolve();
                      },
                    }),
                  ]}
                >
                  <DatePicker style={{ width: '100%' }} placeholder="Select end date" showTime />
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item name="status" label="Status" rules={[{ required: true, message: 'Please select status' }]}>
                  <Select placeholder="Select status">
                    {statusOptions.map((option) => (
                      <Option key={option.value} value={option.value}>
                        <Space>
                          <span style={{ color: option.color }}>{option.icon}</span>
                          {option.label}
                        </Space>
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item
                  name="autoRenew"
                  label={
                    <Space>
                      Auto Renewal
                      <Tooltip title="Automatically renew membership when it expires">
                        <InfoCircleOutlined />
                      </Tooltip>
                    </Space>
                  }
                  valuePropName="checked"
                >
                  <Switch checkedChildren="Enabled" unCheckedChildren="Disabled" />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Payment Details */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <CreditCardOutlined />
                Payment Details
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={8}>
                <Form.Item
                  name={['paymentDetails', 'paymentMethod']}
                  label="Payment Method"
                  rules={[{ required: true, message: 'Please select payment method' }]}
                >
                  <Select placeholder="Select payment method">
                    {paymentMethodOptions.map((option) => (
                      <Option key={option.value} value={option.value}>
                        <Space>
                          <span style={{ color: option.color }}>{option.icon}</span>
                          {option.label}
                        </Space>
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item
                  name={['paymentDetails', 'amountPaid']}
                  label="Amount Paid"
                  rules={[
                    { required: true, message: 'Please enter amount paid' },
                    { type: 'number', min: 0, message: 'Amount must be 0 or greater' },
                  ]}
                >
                  <InputNumber placeholder="0" prefix="₹" style={{ width: '100%' }} min={0} max={100000} />
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item
                  name={['paymentDetails', 'transactionId']}
                  label={
                    <Space>
                      Transaction ID
                      <Tooltip title="Payment gateway transaction reference">
                        <InfoCircleOutlined />
                      </Tooltip>
                    </Space>
                  }
                >
                  <Input placeholder="Enter transaction ID" />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Membership Preview */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <EyeOutlined />
                Membership Preview
              </Space>
            }
            size="small"
          >
            <Form.Item dependencies={['memberType', 'memberId', 'planId', 'startDate', 'endDate', 'status']}>
              {({ getFieldValue }) => {
                const memberType = getFieldValue('memberType');
                const memberId = getFieldValue('memberId');
                const planId = getFieldValue('planId');
                const startDate = getFieldValue('startDate');
                const endDate = getFieldValue('endDate');
                const status = getFieldValue('status');

                if (!memberType || !memberId || !planId) {
                  return (
                    <div className="text-center py-8 text-gray-400">
                      Fill in the basic details to see membership preview
                    </div>
                  );
                }

                const selectedMember = (memberType === 'Vendor' ? mockVendors : mockUsers).find(
                  (m) => m._id === memberId
                );
                const selectedPlan = mockMembershipPlans.find((p) => p._id === planId);
                const daysRemaining = getDaysRemaining(endDate);
                const progressPercentage = getProgressPercentage(startDate, endDate);
                const statusOption = statusOptions.find((s) => s.value === status);

                return (
                  <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 bg-gradient-to-r from-blue-50 to-purple-50">
                    <Row gutter={[16, 16]}>
                      <Col xs={24} md={12}>
                        <div className="space-y-3">
                          <div>
                            <Text strong>{memberType} Membership</Text>
                            <div className="text-lg font-semibold text-blue-600">
                              {selectedMember?.name || selectedMember?.businessName}
                            </div>
                            <Text className="text-sm text-gray-500">{selectedMember?.email}</Text>
                          </div>

                          <div>
                            <Text strong>Plan: </Text>
                            <span className="text-green-600 font-semibold">{selectedPlan?.name}</span>
                            <div className="text-sm text-gray-600">{selectedPlan?.description}</div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Text strong>Status: </Text>
                            {statusOption && (
                              <Tag color={statusOption.color} icon={statusOption.icon}>
                                {statusOption.label}
                              </Tag>
                            )}
                          </div>
                        </div>
                      </Col>

                      <Col xs={24} md={12}>
                        <div className="space-y-3">
                          {startDate && endDate && (
                            <div>
                              <Text strong>Duration</Text>
                              <div className="text-sm">
                                {startDate.format('MMM DD, YYYY')} - {endDate.format('MMM DD, YYYY')}
                              </div>
                              <div className="text-sm text-gray-500">{endDate.diff(startDate, 'days')} days total</div>
                            </div>
                          )}

                          {mode === 'edit' && endDate && (
                            <div>
                              <div className="flex justify-between mb-1">
                                <Text strong>Progress</Text>
                                <Text className="text-sm">{daysRemaining} days remaining</Text>
                              </div>
                              <Progress
                                percent={progressPercentage}
                                status={daysRemaining === 0 ? 'exception' : 'active'}
                                size="small"
                              />
                            </div>
                          )}

                          <div>
                            <Text strong>Price: </Text>
                            <span className="text-2xl font-bold text-green-600">₹{selectedPlan?.price}</span>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </div>
                );
              }}
            </Form.Item>
          </Card>
        </Col>

        {/* Analytics Preview (Edit Mode Only) */}
        {mode === 'edit' && initialValues?._id && (
          <Col span={24}>
            <Card
              title={
                <Space>
                  <BarChartOutlined />
                  Membership Analytics
                </Space>
              }
              size="small"
            >
              <Row gutter={[16, 0]}>
                <Col xs={12} md={6}>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {initialValues.startDate ? dayjs().diff(dayjs(initialValues.startDate), 'days') : 0}
                    </div>
                    <div className="text-sm text-gray-500">Days Active</div>
                  </div>
                </Col>
                <Col xs={12} md={6}>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {initialValues.endDate ? getDaysRemaining(initialValues.endDate) : 0}
                    </div>
                    <div className="text-sm text-gray-500">Days Remaining</div>
                  </div>
                </Col>
                <Col xs={12} md={6}>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      {initialValues.startDate && initialValues.endDate
                        ? getProgressPercentage(initialValues.startDate, initialValues.endDate)
                        : 0}
                      %
                    </div>
                    <div className="text-sm text-gray-500">Completion</div>
                  </div>
                </Col>
                <Col xs={12} md={6}>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{initialValues.autoRenew ? 'Yes' : 'No'}</div>
                    <div className="text-sm text-gray-500">Auto Renew</div>
                  </div>
                </Col>
              </Row>
            </Card>
          </Col>
        )}

        {/* Form Actions */}
        <Col span={24}>
          <Divider />
          <div className="flex justify-between">
            <Space>
              <Button icon={<EyeOutlined />} onClick={handlePreview}>
                Preview
              </Button>
              <Button icon={<ReloadOutlined />} onClick={handleReset}>
                Reset
              </Button>
            </Space>

            <Space>
              {onCancel && <Button onClick={onCancel}>Cancel</Button>}
              <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
                {mode === 'create' ? 'Create Membership' : 'Update Membership'}
              </Button>
            </Space>
          </div>
        </Col>
      </Row>
    </Form>
  );
};

export default MembershipForm;
