import React, { useEffect, useState } from 'react';
import {
  Form,
  Input,
  Select,
  Switch,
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
  AutoComplete,
  message,
} from 'antd';
import {
  SaveOutlined,
  ReloadOutlined,
  InfoCircleOutlined,
  PlusOutlined,
  DeleteOutlined,
  DollarOutlined,
  TagOutlined,
  PictureOutlined,
  FileTextOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { useMutate } from '@/hooks/useMutate';
import { ENDPOINTS } from '@/apis/endpoints';

const { TextArea } = Input;
const { Option } = Select;
const { Text } = Typography;

const AddOnForm = ({
  initialValues = {},
  onSubmit,
  loading = false,
  mode = 'create',
  onCancel,
  existingAddOns = [],
  selectedAddOn,
}) => {
  const [form] = Form.useForm();
  const [imagePreviewList, setImagePreviewList] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [slugPreview, setSlugPreview] = useState('');
  const { mutateAsync: createAddOn } = useMutate('POST', {
    onSuccess: () => {
      message.success('Add-on created successfully');
    },
    onError: (error) => {
      message.error(`Failed to create add-on`);
    },
  });
  const { mutateAsync: updateAddOn } = useMutate('PUT');

  useEffect(() => {
    if (mode === 'edit' && initialValues) {
      const formValues = {
        ...initialValues,
        'pricing.price': initialValues.pricing?.price,
        'pricing.currency': initialValues.pricing?.currency || 'INR',
      };
      form.setFieldsValue(formValues);

      if (initialValues.images) {
        setImagePreviewList(
          initialValues.images.map((img, index) => ({
            uid: index,
            name: img.alt || `image-${index}`,
            status: 'done',
            url: img.url,
            publicId: img.publicId,
            alt: img.alt,
            isPrimary: img.isPrimary,
          }))
        );
      }
    }
  }, [initialValues, mode, form]);

  // Watch form values for preview and slug generation
  const handleValuesChange = (changedValues, allValues) => {
    // Auto-generate slug when name changes
    if (changedValues.name) {
      const generatedSlug = changedValues.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      setSlugPreview(generatedSlug);
      form.setFieldValue('slug', generatedSlug);
    }
  };

  const handleSubmit = async (values) => {
    try {
      const formattedValues = {
        ...values,
        pricing: {
          price: values['pricing.price'],
          currency: values['pricing.currency'] || 'INR',
        },
        images: imagePreviewList.map((img) => ({
          url: img.url,
          publicId: img.publicId,
          alt: img.alt || values.name,
          isPrimary: img.isPrimary || false,
        })),
        slug: values.slug || slugPreview,
      };

      delete formattedValues['pricing.price'];
      delete formattedValues['pricing.currency'];

      if (mode === 'edit') {
        await updateAddOn({
          endpoint: ENDPOINTS.ADDON.UPDATE(selectedAddOn?._id),
          data: formattedValues,
        });
      } else {
        await createAddOn({
          endpoint: ENDPOINTS.ADDON.CREATE,
          data: formattedValues,
        });
      }
      onSubmit();
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const handleReset = () => {
    form.resetFields();
    setImagePreviewList([]);
    setTagInput('');
    setSlugPreview('');
  };

  // Image upload handlers
  const handleImageUpload = ({ fileList }) => {
    setImagePreviewList(fileList);
  };

  const handleSetPrimaryImage = (targetUid) => {
    setImagePreviewList((prev) =>
      prev.map((img) => ({
        ...img,
        isPrimary: img.uid === targetUid,
      }))
    );
  };

  const handleRemoveImage = (file) => {
    setImagePreviewList((prev) => prev.filter((img) => img.uid !== file.uid));
  };

  // Tag handlers
  const handleAddTag = () => {
    if (tagInput.trim()) {
      const currentTags = form.getFieldValue('tags') || [];
      const newTag = tagInput.trim().toLowerCase();

      if (!currentTags.includes(newTag)) {
        form.setFieldValue('tags', [...currentTags, newTag]);
        setTagInput('');
      }
    }
  };

  const handleRemoveTag = (removedTag) => {
    const currentTags = form.getFieldValue('tags') || [];
    form.setFieldValue(
      'tags',
      currentTags.filter((tag) => tag !== removedTag)
    );
  };

  // Duplicate name checker
  const checkDuplicateName = (name) => {
    if (!name || mode === 'edit') return false;
    return existingAddOns.some(
      (addon) => addon.name.toLowerCase() === name.toLowerCase() && addon._id !== initialValues?._id
    );
  };

  // Currency options
  const currencyOptions = [
    { value: 'INR', label: 'Indian Rupee (₹)', symbol: '₹' },
    { value: 'USD', label: 'US Dollar ($)', symbol: '$' },
    { value: 'EUR', label: 'Euro (€)', symbol: '€' },
  ];

  // Common tags for autocomplete
  const commonTags = [
    'installation',
    'maintenance',
    'repair',
    'cleaning',
    'premium',
    'basic',
    'urgent',
    'standard',
    'deluxe',
    'express',
    'weekend',
    'emergency',
    'warranty',
    'insurance',
    'consultation',
    'inspection',
    'setup',
  ];

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      onValuesChange={handleValuesChange}
      size="middle"
      initialValues={{
        'pricing.currency': 'INR',
        isActive: true,
        tags: [],
      }}
    >
      <Row gutter={[16, 0]} className="space-y-4">
        {/* Basic Information */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <FileTextOutlined />
                Basic Information
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="name"
                  label="Add-On Name"
                  rules={[
                    { required: true, message: 'Please enter add-on name' },
                    { max: 150, message: 'Name cannot exceed 150 characters' },
                    {
                      validator: (_, value) => {
                        if (checkDuplicateName(value)) {
                          return Promise.reject('An add-on with this name already exists');
                        }
                        return Promise.resolve();
                      },
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter add-on name"
                    showCount
                    maxLength={150}
                    suffix={
                      <Tooltip title="This will be displayed to customers">
                        <InfoCircleOutlined />
                      </Tooltip>
                    }
                  />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  name="slug"
                  label={
                    <Space>
                      URL Slug
                      <Tooltip title="Auto-generated from name, but you can customize it">
                        <InfoCircleOutlined />
                      </Tooltip>
                    </Space>
                  }
                  rules={[
                    {
                      pattern: /^[a-z0-9-]+$/,
                      message: 'Slug can only contain lowercase letters, numbers, and hyphens',
                    },
                  ]}
                >
                  <Input placeholder="auto-generated-slug" addonBefore="/" value={slugPreview} />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item
                  name="description"
                  label="Description"
                  rules={[
                    { required: true, message: 'Please enter description' },
                    { max: 1000, message: 'Description cannot exceed 1000 characters' },
                    { min: 10, message: 'Description should be at least 10 characters' },
                  ]}
                >
                  <TextArea
                    placeholder="Describe what this add-on provides..."
                    showCount
                    maxLength={1000}
                    rows={4}
                    autoSize={{ minRows: 4, maxRows: 8 }}
                  />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Pricing Configuration */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <DollarOutlined />
                Pricing Configuration
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={16}>
                <Form.Item
                  name="pricing.price"
                  label="Price"
                  rules={[
                    { required: true, message: 'Please enter price' },
                    { type: 'number', min: 0, message: 'Price cannot be negative' },
                  ]}
                >
                  <InputNumber
                    placeholder="0"
                    style={{ width: '100%' }}
                    min={0}
                    max={999999}
                    precision={2}
                    addonBefore={
                      <Form.Item
                        name="pricing.currency"
                        noStyle
                        rules={[{ required: true, message: 'Select currency' }]}
                      >
                        <Select style={{ width: 80 }}>
                          {currencyOptions.map((curr) => (
                            <Option key={curr.value} value={curr.value}>
                              {curr.symbol}
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>
                    }
                  />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Images */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <PictureOutlined />
                Images
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={12}>
                <Form.Item label="Upload Images" extra="Upload multiple images. First image will be set as primary.">
                  <Upload
                    listType="picture-card"
                    fileList={imagePreviewList}
                    onChange={handleImageUpload}
                    onRemove={handleRemoveImage}
                    beforeUpload={() => false} // Prevent auto upload
                    multiple
                    accept="image/*"
                  >
                    {imagePreviewList.length >= 8 ? null : (
                      <div>
                        <PlusOutlined />
                        <div style={{ marginTop: 8 }}>Upload</div>
                      </div>
                    )}
                  </Upload>
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                {imagePreviewList.length > 0 && (
                  <div>
                    <Text strong className="block mb-2">
                      Image Management
                    </Text>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {imagePreviewList.map((img, index) => (
                        <div key={img.uid} className="flex items-center gap-2 p-2 border rounded">
                          <Image
                            width={40}
                            height={40}
                            src={img.url || URL.createObjectURL(img.originFileObj)}
                            className="rounded"
                          />
                          <div className="flex-1 min-w-0">
                            <Text className="text-sm truncate block">{img.name}</Text>
                            <Input
                              size="small"
                              placeholder="Alt text"
                              value={img.alt}
                              onChange={(e) => {
                                const newList = [...imagePreviewList];
                                newList[index].alt = e.target.value;
                                setImagePreviewList(newList);
                              }}
                            />
                          </div>
                          <Space>
                            <Button
                              size="small"
                              type={img.isPrimary ? 'primary' : 'default'}
                              onClick={() => handleSetPrimaryImage(img.uid)}
                            >
                              {img.isPrimary ? 'Primary' : 'Set Primary'}
                            </Button>
                            <Button
                              size="small"
                              danger
                              icon={<DeleteOutlined />}
                              onClick={() => handleRemoveImage(img)}
                            />
                          </Space>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Tags */}
        <Col span={24}>
          <Card
            title={
              <Space>
                <TagOutlined />
                Tags
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={12}>
                <Form.Item label="Add Tags" extra="Tags help with search and categorization">
                  <Space.Compact style={{ width: '100%' }}>
                    <AutoComplete
                      value={tagInput}
                      onChange={setTagInput}
                      onSelect={setTagInput}
                      options={commonTags.map((tag) => ({ value: tag }))}
                      placeholder="Enter tags..."
                      filterOption={(inputValue, option) =>
                        option.value.toLowerCase().indexOf(inputValue.toLowerCase()) !== -1
                      }
                    />
                    <Button type="primary" icon={<PlusOutlined />} onClick={handleAddTag} disabled={!tagInput.trim()}>
                      Add
                    </Button>
                  </Space.Compact>
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item dependencies={['tags']}>
                  {({ getFieldValue }) => {
                    const tags = getFieldValue('tags') || [];

                    return (
                      <div>
                        <Text strong className="block mb-2">
                          Current Tags ({tags.length})
                        </Text>
                        <div className="min-h-16 p-2 border rounded bg-gray-50">
                          {tags.length > 0 ? (
                            <Space wrap>
                              {tags.map((tag, index) => (
                                <Tag key={index} closable onClose={() => handleRemoveTag(tag)} color="blue">
                                  {tag}
                                </Tag>
                              ))}
                            </Space>
                          ) : (
                            <Text className="text-gray-400 text-sm">No tags added</Text>
                          )}
                        </div>
                      </div>
                    );
                  }}
                </Form.Item>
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
                Status & Settings
              </Space>
            }
            size="small"
          >
            <Row gutter={[16, 0]}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="isActive"
                  label="Active Status"
                  valuePropName="checked"
                  extra="Only active add-ons will be available for selection"
                >
                  <Switch checkedChildren="Active" unCheckedChildren="Inactive" defaultChecked />
                </Form.Item>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Form Actions */}
        <Col span={24}>
          <Divider />
          <div className="flex justify-between items-center">
            <Space>
              <Button icon={<ReloadOutlined />} onClick={handleReset}>
                Reset
              </Button>
            </Space>

            <Space>
              {onCancel && <Button onClick={onCancel}>Cancel</Button>}
              <Button type="primary" htmlType="submit" loading={loading} icon={<SaveOutlined />}>
                {mode === 'create' ? 'Create Add-On' : 'Update Add-On'}
              </Button>
            </Space>
          </div>
        </Col>
      </Row>
    </Form>
  );
};

export default AddOnForm;
