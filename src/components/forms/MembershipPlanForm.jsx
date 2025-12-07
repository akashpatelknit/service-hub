import { useEffect, useState } from 'react';
import {
  Form,
  Input,
  InputNumber,
  Switch,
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
  List,
  Select,
  message,
} from 'antd';
import {
  SaveOutlined,
  ReloadOutlined,
  EyeOutlined,
  InfoCircleOutlined,
  DollarOutlined,
  GiftOutlined,
  PlusOutlined,
  DeleteOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { useMutate } from '@/hooks/useMutate';
import { ENDPOINTS } from '@/apis/endpoints';

const { TextArea } = Input;
const { Option } = Select;
const { Title, Text } = Typography;

const MembershipPlanForm = ({ initialValues = {}, loading = false, mode = 'create', onSubmit }) => {
  const [form] = Form.useForm();
  const [benefits, setBenefits] = useState([]);
  const [newBenefit, setNewBenefit] = useState('');

  const { mutateAsync: addPlan } = useMutate('POST', {
    onSuccess: () => {
      message.success('Plan created successfully');
      onSubmit();
    },
  });

  const { mutateAsync: updatePlan } = useMutate('PUT', {
    onSuccess: () => {
      message.success('Plan updated successfully');
      onSubmit();
    },
  });

  useEffect(() => {
    if (mode === 'edit' && initialValues) {
      const formValues = {
        ...initialValues,
      };
      form.setFieldsValue(formValues);
      setBenefits(initialValues.benefits || []);
    }
  }, [initialValues, mode, form]);

  const handleSubmit = async (values) => {
    try {
      const formattedValues = {
        ...values,
        benefits: benefits,
        name: values.name?.trim(),
        description: values.description?.trim(),
      };

      if (mode === 'edit') {
        formattedValues.id = initialValues.id;
        await updatePlan({
          endpoint: ENDPOINTS.MEMBERSHIP.UPDATE_PLAN(initialValues._id),
          data: formattedValues,
        });
        return;
      }
      await addPlan({ endpoint: ENDPOINTS.MEMBERSHIP.CREATE_PLAN, data: formattedValues });
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const handleReset = () => {
    form.resetFields();
    setBenefits([]);
    setNewBenefit('');
  };

  const handlePreview = () => {
    const values = form.getFieldsValue();
    console.log('Preview values:', { ...values, benefits });
  };

  const addBenefit = () => {
    if (newBenefit.trim() && !benefits.includes(newBenefit.trim())) {
      setBenefits([...benefits, newBenefit.trim()]);
      setNewBenefit('');
    }
  };

  const removeBenefit = (index) => {
    setBenefits(benefits.filter((_, i) => i !== index));
  };

  const getDurationDisplay = (durationInDays) => {
    if (!durationInDays) return '';

    if (durationInDays < 30) {
      return `${durationInDays} days`;
    } else if (durationInDays < 365) {
      const months = Math.round(durationInDays / 30);
      return `${months} month${months > 1 ? 's' : ''} (${durationInDays} days)`;
    } else {
      const years = Math.round(durationInDays / 365);
      return `${years} year${years > 1 ? 's' : ''} (${durationInDays} days)`;
    }
  };

  const getPricePerDay = (price, duration) => {
    if (!price || !duration || duration === 0) return 0;
    return (price / duration).toFixed(2);
  };

  const generateSlug = (name) => {
    if (!name) return '';
    return name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const commonDurations = [
    { value: 7, label: '1 Week (7 days)' },
    { value: 14, label: '2 Weeks (14 days)' },
    { value: 30, label: '1 Month (30 days)' },
    { value: 60, label: '2 Months (60 days)' },
    { value: 90, label: '3 Months (90 days)' },
    { value: 180, label: '6 Months (180 days)' },
    { value: 365, label: '1 Year (365 days)' },
  ];

  const commonBenefits = [
    'Higher visibility in customer search results',
    'Priority job allocation in nearby areas',
    'Access to high-value service requests',
    'Lower platform commission rates',
    'Faster payout settlements',
    'Dedicated relationship manager',
    'Verified professional badge',
    'Higher customer trust & profile priority',
    'Early access to new service categories',
    'Performance-based rewards & incentives',
    'Reduced cancellation penalties',
    'Exclusive training & certification programs',
  ];

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      size="middle"
      initialValues={{
        price: 0,
        durationInDays: 30,
        isActive: true,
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
              <Col xs={24} md={12}>
                <Form.Item
                  name="name"
                  label="Plan Name"
                  rules={[
                    { required: true, message: 'Please enter plan name' },
                    { min: 2, message: 'Name must be at least 2 characters' },
                    { max: 100, message: 'Name cannot exceed 100 characters' },
                  ]}
                >
                  <Input
                    placeholder="Enter plan name"
                    onChange={(e) => {
                      const slug = generateSlug(e.target.value);
                      form.setFieldValue('slug', slug);
                    }}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  name="slug"
                  label={
                    <Space>
                      Slug
                      <Tooltip title="URL-friendly version of the plan name. Auto-generated from name.">
                        <InfoCircleOutlined />
                      </Tooltip>
                    </Space>
                  }
                  rules={[
                    { required: true, message: 'Please enter slug' },
                    {
                      pattern: /^[a-z0-9-]+$/,
                      message: 'Slug can only contain lowercase letters, numbers, and hyphens',
                    },
                  ]}
                >
                  <Input placeholder="plan-slug" />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item
                  name="description"
                  label="Description"
                  rules={[{ max: 500, message: 'Description cannot exceed 500 characters' }]}
                >
                  <TextArea placeholder="Describe what this plan offers..." rows={3} showCount maxLength={500} />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Pricing & Duration */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <DollarOutlined />
                Pricing & Duration
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="price"
                  label="Price"
                  rules={[
                    { required: true, message: 'Please enter price' },
                    { type: 'number', min: 0, message: 'Price must be 0 or greater' },
                  ]}
                >
                  <InputNumber
                    placeholder="0"
                    prefix="₹"
                    style={{ width: '100%' }}
                    min={0}
                    max={1000000}
                    formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    parser={(value) => value.replace(/\$\s?|(,*)/g, '')}
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  name="durationInDays"
                  label="Duration (Days)"
                  rules={[
                    { required: true, message: 'Please enter duration' },
                    { type: 'number', min: 1, message: 'Duration must be at least 1 day' },
                  ]}
                >
                  <InputNumber
                    placeholder="30"
                    style={{ width: '100%' }}
                    min={1}
                    max={3650} // Max 10 years
                    addonAfter={
                      <Select
                        style={{ width: 100 }}
                        placeholder="Quick"
                        allowClear
                        onChange={(value) => {
                          if (value) {
                            form.setFieldValue('durationInDays', value);
                          }
                        }}
                      >
                        {commonDurations.map((duration) => (
                          <Option key={duration.value} value={duration.value}>
                            {duration.label}
                          </Option>
                        ))}
                      </Select>
                    }
                  />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item dependencies={['price', 'durationInDays']}>
                  {({ getFieldValue }) => {
                    const price = getFieldValue('price') || 0;
                    const duration = getFieldValue('durationInDays') || 0;
                    const pricePerDay = getPricePerDay(price, duration);
                    const durationDisplay = getDurationDisplay(duration);

                    return (
                      <Alert
                        message="Pricing Summary"
                        description={
                          <div className="space-y-1">
                            <div>
                              Total Price: <strong>₹{price.toLocaleString('en-IN')}</strong>
                            </div>
                            <div>
                              Duration: <strong>{durationDisplay}</strong>
                            </div>
                            {duration > 0 && (
                              <div>
                                Price per day: <strong>₹{pricePerDay}</strong>
                              </div>
                            )}
                          </div>
                        }
                        type="info"
                        showIcon
                      />
                    );
                  }}
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Benefits */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <CheckCircleOutlined />
                Plan Benefits
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col span={24}>
                <div className="space-y-3">
                  <div>
                    <Text strong>Add Benefits</Text>
                    <div className="flex gap-2 mt-2">
                      <Input
                        placeholder="Enter a benefit..."
                        value={newBenefit}
                        onChange={(e) => setNewBenefit(e.target.value)}
                        onPressEnter={addBenefit}
                        style={{ flex: 1 }}
                      />
                      <Button type="primary" icon={<PlusOutlined />} onClick={addBenefit} disabled={!newBenefit.trim()}>
                        Add
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Text strong>Quick Add Common Benefits</Text>
                    <div className="mt-2 space-x-1 space-y-1">
                      {commonBenefits.map((benefit, index) => (
                        <Tag
                          key={index}
                          className="cursor-pointer"
                          onClick={() => {
                            if (!benefits.includes(benefit)) {
                              setBenefits([...benefits, benefit]);
                            }
                          }}
                          color={benefits.includes(benefit) ? 'green' : 'default'}
                        >
                          {benefits.includes(benefit) ? '✓ ' : '+ '}
                          {benefit}
                        </Tag>
                      ))}
                    </div>
                  </div>

                  {benefits.length > 0 && (
                    <div>
                      <Text strong>Selected Benefits ({benefits.length})</Text>
                      <List
                        size="small"
                        bordered
                        dataSource={benefits}
                        className="mt-2"
                        renderItem={(item, index) => (
                          <List.Item
                            actions={[
                              <Button
                                type="text"
                                size="small"
                                danger
                                icon={<DeleteOutlined />}
                                onClick={() => removeBenefit(index)}
                              />,
                            ]}
                          >
                            <CheckCircleOutlined className="text-green-500 mr-2" />
                            {item}
                          </List.Item>
                        )}
                      />
                    </div>
                  )}

                  {benefits.length === 0 && (
                    <Alert
                      message="No benefits added yet"
                      description="Add benefits to make your plan more attractive to potential members."
                      type="warning"
                      showIcon
                    />
                  )}
                </div>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Status & Settings */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <CheckCircleOutlined />
                Plan Status
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col span={24}>
                <Form.Item
                  name="isActive"
                  label={
                    <Space>
                      Plan Status
                      <Tooltip title="Active plans are visible to users and can be purchased">
                        <InfoCircleOutlined />
                      </Tooltip>
                    </Space>
                  }
                  valuePropName="checked"
                >
                  <Switch
                    checkedChildren="Active"
                    unCheckedChildren="Inactive"
                    onChange={(checked) => {
                      // You can add additional logic here if needed
                    }}
                  />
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
              <Button icon={<EyeOutlined />} onClick={handlePreview}>
                Preview
              </Button>
              <Button icon={<ReloadOutlined />} onClick={handleReset}>
                Reset
              </Button>
            </Space>

            <Space>
              <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
                {mode === 'create' ? 'Create Plan' : 'Update Plan'}
              </Button>
            </Space>
          </div>
        </Col>
      </Row>
    </Form>
  );
};

export default MembershipPlanForm;
