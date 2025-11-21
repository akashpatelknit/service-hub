import React, { useEffect } from 'react';
import {
  Form,
  Input,
  Select,
  DatePicker,
  InputNumber,
  Card,
  Row,
  Col,
  Button,
  Space,
  Divider,
  Typography,
  Tooltip,
  Alert,
  message,
} from 'antd';
import {
  SaveOutlined,
  ReloadOutlined,
  InfoCircleOutlined,
  CalendarOutlined,
  UserOutlined,
  DollarOutlined,
  PercentageOutlined,
  TagOutlined,
  GiftOutlined,
  ShoppingOutlined,
  CustomerServiceOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useMutate } from '@/hooks/useMutate';
import { ENDPOINTS } from '@/apis/endpoints';

const { Option } = Select;
const { Text } = Typography;

const CouponForm = ({
  initialValues = {},
  onSubmitSuccess,
  loading = false,
  mode = 'create', // 'create' or 'edit'
}) => {
  const [form] = Form.useForm();

  const { mutateAsync: createCoupon } = useMutate('POST', {
    onSuccess: () => {
      onSubmitSuccess();
      message.success('Coupon create successfully');
    },
  });
  const { mutateAsync: updateCoupon } = useMutate('PUT', {
    onSuccess: () => {
      onSubmitSuccess();
      message.success('Coupon updated successfully');
    },
  });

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
      console.log(initialValues);
      const formattedValues = {
        ...values,
        expiryDate: values.expiryDate?.toISOString(),
        code: values.code?.toUpperCase().trim(),
      };

      if (initialValues?._id) {
        updateCoupon({
          endpoint: ENDPOINTS.COUPON.UPDATE,
          data: formattedValues,
        });
      } else {
        createCoupon({
          endpoint: ENDPOINTS.COUPON.UPDATE,
          data: formattedValues,
        });
      }
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const handleReset = () => {
    form.resetFields();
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
    { value: 'ServiceTemplate', label: 'Services', icon: <CustomerServiceOutlined />, color: 'purple' },
  ];

  const mockUsers = [];

  const mockVendors = [];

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
                        <Button type="text" size="small" onClick={generateCouponCode} disabled={mode === 'edit'}>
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
            </Row>
          </Card>
        </Col>

        {/* Form Actions */}
        <Col span={24}>
          <Divider />
          <div className="flex justify-between">
            <Space>
              <Button icon={<ReloadOutlined />} onClick={handleReset}>
                Reset
              </Button>
            </Space>

            <Space>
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
