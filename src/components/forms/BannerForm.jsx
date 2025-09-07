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
  Upload,
  Image,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import {
  SaveOutlined,
  ReloadOutlined,
  EyeOutlined,
  UploadOutlined,
  InfoCircleOutlined,
  CalendarOutlined,
  UserOutlined,
  LinkOutlined,
  BarChartOutlined,
  GlobalOutlined,
  HomeOutlined,
  ShoppingOutlined,
  TagOutlined,
  BellOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';

const { TextArea } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;
const { Title, Text } = Typography;

const BannerForm = ({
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
        dateRange:
          initialValues.startDate && initialValues.endDate
            ? [dayjs(initialValues.startDate), dayjs(initialValues.endDate)]
            : initialValues.startDate
              ? [dayjs(initialValues.startDate), null]
              : null,
        'targetAudience.userTypes': initialValues.targetAudience?.userTypes || [],
        'targetAudience.locations': initialValues.targetAudience?.locations || [],
        'targetAudience.ageRange.min': initialValues.targetAudience?.ageRange?.min,
        'targetAudience.ageRange.max': initialValues.targetAudience?.ageRange?.max,
        'clickAction.type': initialValues.clickAction?.type || 'none',
        'clickAction.value': initialValues.clickAction?.value || '',
      };
      form.setFieldsValue(formValues);
    }
  }, [initialValues, mode, form]);

  const handleSubmit = async (values) => {
    try {
      const formattedValues = {
        ...values,
        startDate: values.dateRange?.[0]?.toISOString() || new Date().toISOString(),
        endDate: values.dateRange?.[1]?.toISOString() || null,
        targetAudience: {
          userTypes: values['targetAudience.userTypes'] || [],
          locations: values['targetAudience.locations'] || [],
          ageRange: {
            min: values['targetAudience.ageRange.min'],
            max: values['targetAudience.ageRange.max'],
          },
        },
        clickAction: {
          type: values['clickAction.type'] || 'none',
          value: values['clickAction.value'] || '',
        },
      };

      // Remove the flattened fields
      delete formattedValues.dateRange;
      delete formattedValues['targetAudience.userTypes'];
      delete formattedValues['targetAudience.locations'];
      delete formattedValues['targetAudience.ageRange.min'];
      delete formattedValues['targetAudience.ageRange.max'];
      delete formattedValues['clickAction.type'];
      delete formattedValues['clickAction.value'];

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

  const bannerTypes = [
    { value: 'main_banner', label: 'Main Banner', icon: <HomeOutlined />, color: 'blue' },
    { value: 'promotional', label: 'Promotional', icon: <TrophyOutlined />, color: 'red' },
    { value: 'announcement', label: 'Announcement', icon: <BellOutlined />, color: 'orange' },
    { value: 'category', label: 'Category', icon: <TagOutlined />, color: 'green' },
  ];

  const clickActionTypes = [
    { value: 'none', label: 'No Action', icon: <EyeOutlined /> },
    { value: 'external_link', label: 'External Link', icon: <GlobalOutlined /> },
    { value: 'internal_navigation', label: 'Internal Navigation', icon: <LinkOutlined /> },
    { value: 'product', label: 'Product Page', icon: <ShoppingOutlined /> },
    { value: 'category', label: 'Category Page', icon: <TagOutlined /> },
  ];

  const userTypes = [
    { value: 'all', label: 'All Users' },
    { value: 'new_user', label: 'New Users' },
    { value: 'premium', label: 'Premium Users' },
    { value: 'regular', label: 'Regular Users' },
  ];

  const indianCities = [
    'Mumbai',
    'Delhi',
    'Bangalore',
    'Chennai',
    'Kolkata',
    'Hyderabad',
    'Pune',
    'Ahmedabad',
    'Jaipur',
    'Surat',
    'Lucknow',
    'Kanpur',
    'Nagpur',
    'Indore',
    'Thane',
    'Bhopal',
    'Visakhapatnam',
    'Pimpri-Chinchwad',
  ];

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      size="middle"
      initialValues={{
        type: 'main_banner',
        position: 0,
        isActive: true,
        'clickAction.type': 'none',
        'targetAudience.userTypes': ['all'],
      }}
    >
      <Row gutter={[16, 0]}>
        {/* Basic Information */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <InfoCircleOutlined />
                Basic Information
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="title"
                  label="Banner Title"
                  rules={[
                    { required: true, message: 'Please enter banner title' },
                    { max: 100, message: 'Title cannot exceed 100 characters' },
                  ]}
                >
                  <Input placeholder="Enter banner title" showCount maxLength={100} />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  name="subtitle"
                  label="Subtitle (Optional)"
                  rules={[{ max: 200, message: 'Subtitle cannot exceed 200 characters' }]}
                >
                  <Input placeholder="Enter banner subtitle" showCount maxLength={200} />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item
                  name="description"
                  label="Description (Optional)"
                  rules={[{ max: 500, message: 'Description cannot exceed 500 characters' }]}
                >
                  <TextArea placeholder="Enter banner description" showCount maxLength={500} rows={3} />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  name="type"
                  label="Banner Type"
                  rules={[{ required: true, message: 'Please select banner type' }]}
                >
                  <Select placeholder="Select banner type">
                    {bannerTypes.map((type) => (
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
                <Form.Item
                  name="position"
                  label={
                    <Space>
                      Position
                      <Tooltip title="Lower numbers appear first">
                        <InfoCircleOutlined />
                      </Tooltip>
                    </Space>
                  }
                  rules={[{ required: true, message: 'Please enter position' }]}
                >
                  <InputNumber placeholder="0" min={0} style={{ width: '100%' }} />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Image Configuration */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <UploadOutlined />
                Image Configuration
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={16}>
                <Form.Item
                  name="imageUrl"
                  label="Image URL"
                  rules={[
                    { required: true, message: 'Please enter image URL' },
                    { type: 'url', message: 'Please enter a valid URL' },
                  ]}
                >
                  <Input
                    placeholder="https://example.com/banner-image.jpg"
                    addonAfter={
                      <Tooltip title="Upload image">
                        <UploadOutlined />
                      </Tooltip>
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item name="imageAlt" label="Alt Text (Optional)">
                  <Input placeholder="Image description for accessibility" />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item dependencies={['imageUrl']}>
                  {({ getFieldValue }) => {
                    const imageUrl = getFieldValue('imageUrl');
                    return imageUrl ? (
                      <div>
                        <Text strong>Preview:</Text>
                        <div style={{ marginTop: 8 }}>
                          <Image
                            width={200}
                            height={100}
                            src={imageUrl}
                            placeholder="Loading..."
                            fallback="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDIwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik04MCA0MEgxMjBWNjBIODBWNDBaIiBmaWxsPSIjRDlEOUQ5Ii8+Cjx0ZXh0IHg9IjEwMCIgeT0iNTUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzk5OTk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SW1hZ2UgUHJldmlldyI8L3RleHQ+Cjwvc3ZnPg=="
                          />
                        </div>
                      </div>
                    ) : null;
                  }}
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Schedule & Status */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <CalendarOutlined />
                Schedule & Status
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={16}>
                <Form.Item
                  name="dateRange"
                  label={
                    <Space>
                      Schedule
                      <Tooltip title="Leave end date empty for permanent banner">
                        <InfoCircleOutlined />
                      </Tooltip>
                    </Space>
                  }
                >
                  <RangePicker
                    style={{ width: '100%' }}
                    placeholder={['Start Date', 'End Date (Optional)']}
                    allowEmpty={[false, true]}
                    showTime
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={8}>
                <Form.Item name="isActive" label="Active Status" valuePropName="checked">
                  <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Click Action */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <LinkOutlined />
                Click Action
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={12}>
                <Form.Item name="clickAction.type" label="Action Type">
                  <Select placeholder="Select click action">
                    {clickActionTypes.map((action) => (
                      <Option key={action.value} value={action.value}>
                        <Space>
                          {action.icon}
                          {action.label}
                        </Space>
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item dependencies={['clickAction.type']}>
                  {({ getFieldValue }) => {
                    const actionType = getFieldValue(['clickAction', 'type']);
                    const shouldShowValue = actionType && actionType !== 'none';

                    return shouldShowValue ? (
                      <Form.Item
                        name="clickAction.value"
                        label="Action Value"
                        rules={[
                          { required: true, message: 'Please enter action value' },
                          actionType === 'external_link'
                            ? { type: 'url', message: 'Please enter a valid URL' }
                            : undefined,
                        ].filter(Boolean)}
                      >
                        <Input
                          placeholder={
                            actionType === 'external_link'
                              ? 'https://example.com'
                              : actionType === 'internal_navigation'
                                ? '/path/to/page'
                                : actionType === 'product'
                                  ? 'product-id'
                                  : actionType === 'category'
                                    ? 'category-slug'
                                    : 'Enter value'
                          }
                        />
                      </Form.Item>
                    ) : null;
                  }}
                </Form.Item>
              </Col>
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
                <Form.Item name="targetAudience.userTypes" label="User Types">
                  <Select mode="multiple" placeholder="Select target user types" allowClear>
                    {userTypes.map((type) => (
                      <Option key={type.value} value={type.value}>
                        {type.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item name="targetAudience.locations" label="Target Locations (Optional)">
                  <Select
                    mode="multiple"
                    placeholder="Select target cities"
                    allowClear
                    showSearch
                    filterOption={(input, option) => option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
                  >
                    {indianCities.map((city) => (
                      <Option key={city} value={city}>
                        {city}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item name="targetAudience.ageRange.min" label="Minimum Age (Optional)">
                  <InputNumber placeholder="18" min={0} max={100} style={{ width: '100%' }} />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item name="targetAudience.ageRange.max" label="Maximum Age (Optional)">
                  <InputNumber placeholder="65" min={0} max={100} style={{ width: '100%' }} />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Analytics Preview (Edit Mode Only) */}
        {mode === 'edit' && initialValues?.analytics && (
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
                <Col xs={8} md={6}>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{initialValues.analytics.views || 0}</div>
                    <div className="text-sm text-gray-500">Views</div>
                  </div>
                </Col>
                <Col xs={8} md={6}>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{initialValues.analytics.impressions || 0}</div>
                    <div className="text-sm text-gray-500">Impressions</div>
                  </div>
                </Col>
                <Col xs={8} md={6}>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">{initialValues.analytics.clicks || 0}</div>
                    <div className="text-sm text-gray-500">Clicks</div>
                  </div>
                </Col>
                <Col xs={24} md={6}>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {initialValues.analytics.impressions > 0
                        ? ((initialValues.analytics.clicks / initialValues.analytics.impressions) * 100).toFixed(2)
                        : 0}
                      %
                    </div>
                    <div className="text-sm text-gray-500">CTR</div>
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
                {mode === 'create' ? 'Create Banner' : 'Update Banner'}
              </Button>
            </Space>
          </div>
        </Col>
      </Row>
    </Form>
  );
};

export default BannerForm;
