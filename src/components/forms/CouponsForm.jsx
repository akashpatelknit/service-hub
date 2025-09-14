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
  PercentageOutlined,
  TagOutlined,
  GiftOutlined,
  BarChartOutlined,
  ShoppingOutlined,
  CustomerServiceOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';

const { TextArea } = Input;
const { Option } = Select;
const { Title, Text } = Typography;

const CouponForm = ({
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
        expiryDate: initialValues.expiryDate ? dayjs(initialValues.expiryDate) : null,
      };
      form.setFieldsValue(formValues);
    }
  }, [initialValues, mode, form]);

  const handleSubmit = async (values) => {
    try {
      const formattedValues = {
        ...values,
        expiryDate: values.expiryDate?.toISOString(),
        code: values.code?.toUpperCase().trim(),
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

  const generateCouponCode = () => {
    const timestamp = Date.now().toString(36);
    const randomStr = Math.random().toString(36).substring(2, 8);
    const code = `COUPON${timestamp}${randomStr}`.toUpperCase();
    form.setFieldValue('code', code);
  };

  const discountTypes = [
    { value: 'percentage', label: 'Percentage', icon: <PercentageOutlined />, color: 'green' },
    { value: 'fixed', label: 'Fixed Amount', icon: <DollarOutlined />, color: 'blue' },
  ];

  const appliesToOptions = [
    { value: 'Product', label: 'Products', icon: <ShoppingOutlined />, color: 'blue' },
    { value: 'Service', label: 'Services', icon: <CustomerServiceOutlined />, color: 'purple' },
  ];

  // Mock data - In real app, these would come from API calls
  const mockProducts = [
    { _id: '1', name: 'iPhone 14 Pro' },
    { _id: '2', name: 'Samsung Galaxy S23' },
    { _id: '3', name: 'MacBook Air M2' },
    { _id: '4', name: 'Dell XPS 13' },
    { _id: '5', name: 'iPad Air' },
  ];

  const mockServices = [
    { _id: '1', name: 'Premium Support' },
    { _id: '2', name: 'Installation Service' },
    { _id: '3', name: 'Extended Warranty' },
    { _id: '4', name: 'Data Recovery' },
    { _id: '5', name: 'Setup & Configuration' },
  ];

  const mockUsers = [
    { _id: '1', name: 'John Doe', email: 'john@example.com' },
    { _id: '2', name: 'Jane Smith', email: 'jane@example.com' },
    { _id: '3', name: 'Mike Johnson', email: 'mike@example.com' },
  ];

  const mockVendors = [
    { _id: '1', name: 'TechStore India', email: 'contact@techstore.com' },
    { _id: '2', name: 'ElectroMart', email: 'sales@electromart.com' },
    { _id: '3', name: 'GadgetWorld', email: 'info@gadgetworld.com' },
  ];

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      size="middle"
      initialValues={{
        discountType: 'percentage',
        appliesTo: 'Product',
        usageLimit: 1,
        minPurchase: 0,
      }}
    >
      <Row gutter={[16, 0]}>
        {/* Basic Information */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <GiftOutlined />
                Basic Information
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={16}>
                <Form.Item
                  name="code"
                  label="Coupon Code"
                  rules={[
                    { required: true, message: 'Please enter coupon code' },
                    { min: 3, message: 'Code must be at least 3 characters' },
                    { max: 50, message: 'Code cannot exceed 50 characters' },
                    {
                      pattern: /^[A-Z0-9_-]+$/,
                      message: 'Only uppercase letters, numbers, hyphens and underscores allowed',
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter coupon code"
                    style={{ textTransform: 'uppercase' }}
                    addonAfter={
                      <Tooltip title="Generate random code">
                        <Button type="text" size="small" onClick={generateCouponCode}>
                          Generate
                        </Button>
                      </Tooltip>
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item
                  name="appliesTo"
                  label="Applies To"
                  rules={[{ required: true, message: 'Please select what this coupon applies to' }]}
                >
                  <Select placeholder="Select category">
                    {appliesToOptions.map((option) => (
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
                <Form.Item dependencies={['appliesTo']}>
                  {({ getFieldValue }) => {
                    const appliesTo = getFieldValue('appliesTo');
                    const items = appliesTo === 'Product' ? mockProducts : mockServices;

                    return (
                      <Form.Item
                        name="applicableItems"
                        label={
                          <Space>
                            Applicable {appliesTo}s (Optional)
                            <Tooltip title={`Leave empty to apply to all ${appliesTo?.toLowerCase()}s`}>
                              <InfoCircleOutlined />
                            </Tooltip>
                          </Space>
                        }
                      >
                        <Select
                          mode="multiple"
                          placeholder={`Select specific ${appliesTo?.toLowerCase()}s or leave empty for all`}
                          allowClear
                          showSearch
                          filterOption={(input, option) =>
                            option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                          }
                        >
                          {items.map((item) => (
                            <Option key={item._id} value={item._id}>
                              {item.name}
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

        {/* Discount Configuration */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <TagOutlined />
                Discount Configuration
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="discountType"
                  label="Discount Type"
                  rules={[{ required: true, message: 'Please select discount type' }]}
                >
                  <Select placeholder="Select discount type">
                    {discountTypes.map((type) => (
                      <Option key={type.value} value={type.value}>
                        <Space>
                          <span style={{ color: type.color }}>{type.icon}</span>
                          {type.label}
                        </Space>
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item dependencies={['discountType']}>
                  {({ getFieldValue }) => {
                    const discountType = getFieldValue('discountType');
                    const isPercentage = discountType === 'percentage';

                    return (
                      <Form.Item
                        name="discountValue"
                        label={isPercentage ? 'Discount Percentage' : 'Discount Amount'}
                        rules={[
                          { required: true, message: 'Please enter discount value' },
                          { type: 'number', min: 0.01, message: 'Discount must be greater than 0' },
                          isPercentage
                            ? { type: 'number', max: 100, message: 'Percentage cannot exceed 100%' }
                            : { type: 'number', max: 100000, message: 'Amount cannot exceed ₹1,00,000' },
                        ]}
                      >
                        <InputNumber
                          placeholder={isPercentage ? '10' : '100'}
                          prefix={isPercentage ? null : '₹'}
                          suffix={isPercentage ? '%' : null}
                          style={{ width: '100%' }}
                          min={0.01}
                          max={isPercentage ? 100 : 100000}
                          step={isPercentage ? 0.1 : 1}
                        />
                      </Form.Item>
                    );
                  }}
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  name="minPurchase"
                  label={
                    <Space>
                      Minimum Purchase Amount
                      <Tooltip title="Minimum order value required to use this coupon">
                        <InfoCircleOutlined />
                      </Tooltip>
                    </Space>
                  }
                >
                  <InputNumber placeholder="0" prefix="₹" style={{ width: '100%' }} min={0} max={1000000} />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item dependencies={['discountType']}>
                  {({ getFieldValue }) => {
                    const discountType = getFieldValue('discountType');
                    const isPercentage = discountType === 'percentage';

                    return isPercentage ? (
                      <Form.Item
                        name="maxDiscount"
                        label={
                          <Space>
                            Maximum Discount Amount
                            <Tooltip title="Maximum discount amount for percentage coupons">
                              <InfoCircleOutlined />
                            </Tooltip>
                          </Space>
                        }
                      >
                        <InputNumber placeholder="1000" prefix="₹" style={{ width: '100%' }} min={1} max={100000} />
                      </Form.Item>
                    ) : null;
                  }}
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Usage & Validity */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <CalendarOutlined />
                Usage & Validity
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="expiryDate"
                  label="Expiry Date"
                  rules={[
                    { required: true, message: 'Please select expiry date' },
                    {
                      validator: (_, value) => {
                        if (value && value.isBefore(dayjs(), 'day')) {
                          return Promise.reject('Expiry date cannot be in the past');
                        }
                        return Promise.resolve();
                      },
                    },
                  ]}
                >
                  <DatePicker
                    style={{ width: '100%' }}
                    placeholder="Select expiry date"
                    showTime
                    disabledDate={(current) => current && current < dayjs().startOf('day')}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  name="usageLimit"
                  label={
                    <Space>
                      Usage Limit
                      <Tooltip title="Total number of times this coupon can be used">
                        <InfoCircleOutlined />
                      </Tooltip>
                    </Space>
                  }
                  rules={[
                    { required: true, message: 'Please enter usage limit' },
                    { type: 'number', min: 1, message: 'Usage limit must be at least 1' },
                  ]}
                >
                  <InputNumber placeholder="1" style={{ width: '100%' }} min={1} max={1000000} />
                </Form.Item>
              </Col>

              {mode === 'edit' && initialValues?.usedCount !== undefined && (
                <Col span={24}>
                  <Alert
                    message={`Usage Statistics: ${initialValues.usedCount} out of ${initialValues.usageLimit} uses completed`}
                    type="info"
                    showIcon
                  />
                </Col>
              )}
            </Row>
          </Card>
        </Col>

        {/* Target Audience */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <UserOutlined />
                Target Audience
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="userSpecific"
                  label={
                    <Space>
                      Specific Users (Optional)
                      <Tooltip title="Leave empty to make coupon available to all users">
                        <InfoCircleOutlined />
                      </Tooltip>
                    </Space>
                  }
                >
                  <Select
                    mode="multiple"
                    placeholder="Select specific users or leave empty for all users"
                    allowClear
                    showSearch
                    filterOption={(input, option) => option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
                  >
                    {mockUsers.map((user) => (
                      <Option key={user._id} value={user._id}>
                        <div>
                          <div>{user.name}</div>
                          <Text className="text-xs text-gray-500">{user.email}</Text>
                        </div>
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  name="vendorSpecific"
                  label={
                    <Space>
                      Specific Vendors (Optional)
                      <Tooltip title="Leave empty to make coupon available for all vendors">
                        <InfoCircleOutlined />
                      </Tooltip>
                    </Space>
                  }
                >
                  <Select
                    mode="multiple"
                    placeholder="Select specific vendors or leave empty for all vendors"
                    allowClear
                    showSearch
                    filterOption={(input, option) => option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
                  >
                    {mockVendors.map((vendor) => (
                      <Option key={vendor._id} value={vendor._id}>
                        <div>
                          <div>{vendor.name}</div>
                          <Text className="text-xs text-gray-500">{vendor.email}</Text>
                        </div>
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              <Col span={24}>
                <Alert
                  message="Targeting Rules"
                  description="If no specific users or vendors are selected, the coupon will be available globally. If both users and vendors are specified, the coupon will be valid for those users when purchasing from those vendors."
                  type="info"
                  showIcon
                />
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Preview Section */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <EyeOutlined />
                Coupon Preview
              </Space>
            }
            size="small"
          >
            <Form.Item
              dependencies={['code', 'discountType', 'discountValue', 'maxDiscount', 'minPurchase', 'expiryDate']}
            >
              {({ getFieldValue }) => {
                const code = getFieldValue('code');
                const discountType = getFieldValue('discountType');
                const discountValue = getFieldValue('discountValue');
                const maxDiscount = getFieldValue('maxDiscount');
                const minPurchase = getFieldValue('minPurchase');
                const expiryDate = getFieldValue('expiryDate');

                if (!code || !discountType || !discountValue) {
                  return (
                    <div className="text-center py-8 text-gray-400">
                      Fill in the basic details to see coupon preview
                    </div>
                  );
                }

                const formatDiscount = () => {
                  if (discountType === 'percentage') {
                    const percentText = `${discountValue}% OFF`;
                    return maxDiscount ? `${percentText} (Max ₹${maxDiscount})` : percentText;
                  }
                  return `₹${discountValue} OFF`;
                };

                return (
                  <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 bg-gradient-to-r from-blue-50 to-purple-50">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600 mb-2">{code}</div>
                      <div className="text-3xl font-bold text-green-600 mb-3">{formatDiscount()}</div>

                      <div className="space-y-2">
                        {minPurchase > 0 && <Tag color="orange">Minimum Purchase: ₹{minPurchase}</Tag>}
                        {expiryDate && <Tag color="red">Valid Until: {expiryDate.format('MMM DD, YYYY')}</Tag>}
                      </div>

                      <div className="mt-4 text-sm text-gray-600">This is how your coupon will appear to users</div>
                    </div>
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
                  Current Analytics
                </Space>
              }
              size="small"
            >
              <Row gutter={[16, 0]}>
                <Col xs={12} md={6}>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{initialValues.usedCount || 0}</div>
                    <div className="text-sm text-gray-500">Times Used</div>
                  </div>
                </Col>
                <Col xs={12} md={6}>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{initialValues.usageLimit || 0}</div>
                    <div className="text-sm text-gray-500">Usage Limit</div>
                  </div>
                </Col>
                <Col xs={12} md={6}>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      {initialValues.usageLimit > 0
                        ? Math.round((initialValues.usedCount / initialValues.usageLimit) * 100)
                        : 0}
                      %
                    </div>
                    <div className="text-sm text-gray-500">Usage Rate</div>
                  </div>
                </Col>
                <Col xs={12} md={6}>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {initialValues.expiryDate
                        ? Math.max(0, dayjs(initialValues.expiryDate).diff(dayjs(), 'days'))
                        : 0}
                    </div>
                    <div className="text-sm text-gray-500">Days Left</div>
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
                {mode === 'create' ? 'Create Coupon' : 'Update Coupon'}
              </Button>
            </Space>
          </div>
        </Col>
      </Row>
    </Form>
  );
};

export default CouponForm;
