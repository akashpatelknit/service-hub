import React, { useEffect, useState } from 'react';
import {
  Form,
  Input,
  Select,
  InputNumber,
  Switch,
  Button,
  Upload,
  Card,
  Row,
  Col,
  Space,
  Divider,
  message,
  Tag,
  Modal,
  Table,
  Collapse,
  Typography,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  UploadOutlined,
  InfoCircleOutlined,
  TagsOutlined,
  DollarOutlined,
  ClockCircleOutlined,
  QuestionCircleOutlined,
} from '@ant-design/icons';
import { useCreateServiceTemplate, useUpdateServiceTemplate } from '../../hooks/mutations/useServiceTemplateMutations';
import { useCategories } from '../../hooks/queries/useCategory';
import { useLocation, useNavigate } from 'react-router-dom';
import { useServiceTemplateById } from '../../hooks/queries/useServiceTemplate';

const { TextArea } = Input;
const { Option } = Select;
const { Panel } = Collapse;
const { Title, Text } = Typography;

const CreateServiceTemplate = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [imageList, setImageList] = useState([]);
  const [features, setFeatures] = useState([]);
  const [supportedBrands, setSupportedBrands] = useState([]);
  const [commonFaqs, setCommonFaqs] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const { mutateAsync: createService } = useCreateServiceTemplate();
  const { mutateAsync: updateService } = useUpdateServiceTemplate();

  const { data: categoryData = {}, isLoading: isCategoryLoading } = useCategories({ level: 1, type: 'service' });
  const categories = categoryData.categories || [];

  const { data: subCategoryData = {}, isLoading: isSubCategoryLoading } = useCategories({
    level: 2,
    type: 'service',
    parentCategory: selectedCategory,
  });
  const subCategories = subCategoryData.categories || [];

  const { data } = useServiceTemplateById(id);

  const isEditMode = Boolean(id && data);

  useEffect(() => {
    if (data) {
      form.setFieldsValue({
        title: data.title,
        slug: data.slug,
        description: data.description,
        shortDescription: data.shortDescription,
        category: data.category?._id,
        subCategory: data.subCategory?._id,
        childCategory: data.childCategory?._id,
        images: data.images || [],
        features: data.features || [],
        supportedBrands: data.supportedBrands || [],
        commonFaqs: data.commonFaqs || [],
        pricingGuidelines: data.pricingGuidelines || {},
        createdBy: data.createdBy,
        updatedBy: data.updatedBy,
        defaultIncluded: data.defaultIncluded || [],
        defaultExcluded: data.defaultExcluded || [],
      });
      setImageList(data.images || []);
      setFeatures(data.features || []);
      setSupportedBrands(data.supportedBrands || []);
      setCommonFaqs(data.commonFaqs || []);
      console.log('Form data set from existing service template:', data);
    } else {
      form.resetFields();
      setImageList([]);
      setFeatures([]);
      setSupportedBrands([]);
      setCommonFaqs([]);
      console.log('Form reset for new service template');
    }
  }, [data, form]);

  // Generate slug from title
  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const handleTitleChange = (e) => {
    const title = e.target.value;
    const slug = generateSlug(title);
    form.setFieldsValue({ slug });
  };

  // Handle image upload
  const handleImageUpload = (info) => {
    const { fileList } = info;
    setImageList(fileList);
  };

  // Add feature
  const addFeature = () => {
    setFeatures([...features, { name: '', description: '', icon: '' }]);
  };

  // Remove feature
  const removeFeature = (index) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  // Update feature
  const updateFeature = (index, field, value) => {
    const updatedFeatures = [...features];
    updatedFeatures[index][field] = value;
    setFeatures(updatedFeatures);
  };

  // Add supported brand
  const addSupportedBrand = () => {
    setSupportedBrands([...supportedBrands, { name: '', logo: '', isActive: true }]);
  };

  // Remove supported brand
  const removeSupportedBrand = (index) => {
    setSupportedBrands(supportedBrands.filter((_, i) => i !== index));
  };

  // Update supported brand
  const updateSupportedBrand = (index, field, value) => {
    const updatedBrands = [...supportedBrands];
    updatedBrands[index][field] = value;
    setSupportedBrands(updatedBrands);
  };

  // Add FAQ
  const addFaq = () => {
    setCommonFaqs([...commonFaqs, { question: '', answer: '', order: commonFaqs.length }]);
  };

  // Remove FAQ
  const removeFaq = (index) => {
    setCommonFaqs(commonFaqs.filter((_, i) => i !== index));
  };

  // Update FAQ
  const updateFaq = (index, field, value) => {
    const updatedFaqs = [...commonFaqs];
    updatedFaqs[index][field] = value;
    setCommonFaqs(updatedFaqs);
  };

  // Form submission
  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      // Prepare the data according to the schema
      const formData = {
        ...values,
        images: imageList.map((file, index) => ({
          url: file.url || file.thumbUrl,
          publicId: file.uid,
          alt: `${values.title} - Image ${index + 1}`,
          isPrimary: index === 0,
        })),
        features,
        supportedBrands,
        commonFaqs,
        createdBy: values.createdBy,
        updatedBy: values.createdBy,
      };

      if (isEditMode) {
        // Update existing service template
        await updateService({ id, serviceData: formData });
        message.success('Service template updated successfully');
      } else {
        // Create new service template
        await createService({ formData });
        message.success('Service template created successfully');
      }
    } catch (error) {
      message.error('Failed to create service template. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: '100%', margin: '0 auto' }}>
      <Card
        title={
          <div className="space-x-4">
            <Button onClick={() => navigate(-1)}>Back</Button>
            <span>{isEditMode ? 'Edit Service Template' : 'Create Service Template'}</span>
          </div>
        }
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Collapse defaultActiveKey={['1', '2', '7']} size="large">
            {/* Basic Information */}
            <Panel header="Basic Information" key="1" extra={<InfoCircleOutlined />}>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Service Title"
                    name="title"
                    rules={[
                      { required: true, message: 'Service title is required' },
                      { max: 200, message: 'Title cannot exceed 200 characters' },
                    ]}
                  >
                    <Input placeholder="Enter service title" onChange={handleTitleChange} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Slug" name="slug" rules={[{ required: true, message: 'Slug is required' }]}>
                    <Input placeholder="auto-generated-slug" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                label="Description"
                name="description"
                rules={[
                  { required: true, message: 'Description is required' },
                  { max: 2000, message: 'Description cannot exceed 2000 characters' },
                ]}
              >
                <TextArea rows={4} placeholder="Enter detailed service description" showCount maxLength={2000} />
              </Form.Item>

              <Form.Item
                label="Short Description"
                name="shortDescription"
                rules={[{ max: 300, message: 'Short description cannot exceed 300 characters' }]}
              >
                <TextArea rows={2} placeholder="Enter brief service description" showCount maxLength={300} />
              </Form.Item>
            </Panel>

            {/* Category Selection */}
            <Panel header="Category Structure" key="2" extra={<TagsOutlined />}>
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item
                    label="Category"
                    name="category"
                    rules={[{ required: true, message: 'Category is required' }]}
                  >
                    <Select placeholder="Select category" onChange={(value) => setSelectedCategory(value)}>
                      {!isCategoryLoading &&
                        categories.map((cat) => (
                          <Option key={cat._id} value={cat._id}>
                            {cat.name}
                          </Option>
                        ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="Sub Category"
                    name="subCategory"
                    rules={[{ required: true, message: 'Sub category is required' }]}
                  >
                    <Select placeholder="Select sub category">
                      {!isSubCategoryLoading &&
                        subCategories.map((subCat) => (
                          <Option key={subCat._id} value={subCat._id}>
                            {subCat.name}
                          </Option>
                        ))}
                    </Select>
                  </Form.Item>
                </Col>
                {/* <Col span={8}>
                  <Form.Item label="Child Category (Optional)" name="childCategory">
                    <Select placeholder="Select child category">
                      {mockCategories
                        .flatMap((cat) => cat.children.flatMap((subCat) => subCat.children || []))
                        .map((childCat) => (
                          <Option key={childCat.id} value={childCat.id}>
                            {childCat.name}
                          </Option>
                        ))}
                    </Select>
                  </Form.Item>
                </Col> */}
              </Row>
            </Panel>

            {/* Service Images */}
            <Panel header="Service Images" key="3" extra={<UploadOutlined />}>
              <Form.Item label="Upload Images" extra="Upload service images. First image will be set as primary.">
                <Upload
                  listType="picture-card"
                  fileList={imageList}
                  onChange={handleImageUpload}
                  beforeUpload={() => false}
                  multiple
                >
                  {imageList.length < 5 && (
                    <div>
                      <PlusOutlined />
                      <div style={{ marginTop: 8 }}>Upload</div>
                    </div>
                  )}
                </Upload>
              </Form.Item>
            </Panel>

            {/* Service Features */}
            <Panel header="Service Features" key="4">
              <div style={{ marginBottom: '16px' }}>
                <Button type="dashed" onClick={addFeature} icon={<PlusOutlined />}>
                  Add Feature
                </Button>
              </div>
              {features.map((feature, index) => (
                <Card key={index} size="small" style={{ marginBottom: '8px' }}>
                  <Row gutter={8} align="middle">
                    <Col span={8}>
                      <Input
                        placeholder="Feature name"
                        value={feature.name}
                        onChange={(e) => updateFeature(index, 'name', e.target.value)}
                      />
                    </Col>
                    <Col span={8}>
                      <Input
                        placeholder="Description"
                        value={feature.description}
                        onChange={(e) => updateFeature(index, 'description', e.target.value)}
                      />
                    </Col>
                    <Col span={6}>
                      <Input
                        placeholder="Icon class"
                        value={feature.icon}
                        onChange={(e) => updateFeature(index, 'icon', e.target.value)}
                      />
                    </Col>
                    <Col span={2}>
                      <Button type="text" danger icon={<DeleteOutlined />} onClick={() => removeFeature(index)} />
                    </Col>
                  </Row>
                </Card>
              ))}
            </Panel>

            {/* Service Details */}
            <Panel header="Service Details" key="5">
              <Form.Item label="What's Included">
                <Form.List name="defaultIncluded">
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map(({ key, name, ...restField }) => (
                        <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                          <Form.Item {...restField} name={[name]} style={{ flex: 1 }}>
                            <Input placeholder="What's included" />
                          </Form.Item>
                          <Button type="text" danger onClick={() => remove(name)} icon={<DeleteOutlined />} />
                        </Space>
                      ))}
                      <Form.Item>
                        <Button type="dashed" onClick={() => add()} icon={<PlusOutlined />}>
                          Add Included Item
                        </Button>
                      </Form.Item>
                    </>
                  )}
                </Form.List>
              </Form.Item>

              <Form.Item label="What's Excluded">
                <Form.List name="defaultExcluded">
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map(({ key, name, ...restField }) => (
                        <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                          <Form.Item {...restField} name={[name]} style={{ flex: 1 }}>
                            <Input placeholder="What's excluded" />
                          </Form.Item>
                          <Button type="text" danger onClick={() => remove(name)} icon={<DeleteOutlined />} />
                        </Space>
                      ))}
                      <Form.Item>
                        <Button type="dashed" onClick={() => add()} icon={<PlusOutlined />}>
                          Add Excluded Item
                        </Button>
                      </Form.Item>
                    </>
                  )}
                </Form.List>
              </Form.Item>

              <Form.Item label="Requirements">
                <Form.List name="requirements">
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map(({ key, name, ...restField }) => (
                        <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                          <Form.Item {...restField} name={[name]} style={{ flex: 1 }}>
                            <Input placeholder="Service requirement" />
                          </Form.Item>
                          <Button type="text" danger onClick={() => remove(name)} icon={<DeleteOutlined />} />
                        </Space>
                      ))}
                      <Form.Item>
                        <Button type="dashed" onClick={() => add()} icon={<PlusOutlined />}>
                          Add Requirement
                        </Button>
                      </Form.Item>
                    </>
                  )}
                </Form.List>
              </Form.Item>
            </Panel>

            {/* Supported Brands */}
            <Panel header="Supported Brands" key="6">
              <div style={{ marginBottom: '16px' }}>
                <Button type="dashed" onClick={addSupportedBrand} icon={<PlusOutlined />}>
                  Add Brand
                </Button>
              </div>
              {supportedBrands.map((brand, index) => (
                <Card key={index} size="small" style={{ marginBottom: '8px' }}>
                  <Row gutter={8} align="middle">
                    <Col span={8}>
                      <Input
                        placeholder="Brand name"
                        value={brand.name}
                        onChange={(e) => updateSupportedBrand(index, 'name', e.target.value)}
                      />
                    </Col>
                    <Col span={8}>
                      <Input
                        placeholder="Logo URL"
                        value={brand.logo}
                        onChange={(e) => updateSupportedBrand(index, 'logo', e.target.value)}
                      />
                    </Col>
                    <Col span={6}>
                      <Switch
                        checked={brand.isActive}
                        onChange={(checked) => updateSupportedBrand(index, 'isActive', checked)}
                        checkedChildren="Active"
                        unCheckedChildren="Inactive"
                      />
                    </Col>
                    <Col span={2}>
                      <Button
                        type="text"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => removeSupportedBrand(index)}
                      />
                    </Col>
                  </Row>
                </Card>
              ))}
            </Panel>

            {/* Pricing Guidelines */}
            <Panel header="Pricing Guidelines" key="7" extra={<DollarOutlined />}>
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item
                    label="Base Price"
                    name={['pricingGuidelines', 'basePrice']}
                    rules={[
                      { required: true, message: 'Base price is required' },
                      { type: 'number', min: 0, message: 'Price cannot be negative' },
                    ]}
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="0"
                      min={0}
                      formatter={(value) => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                      parser={(value) => value.replace(/₹\s?|(,*)/g, '')}
                    />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    label="Max Price (Optional)"
                    name={['pricingGuidelines', 'maxPrice']}
                    rules={[{ type: 'number', min: 0, message: 'Price cannot be negative' }]}
                  >
                    <InputNumber
                      style={{ width: '100%' }}
                      placeholder="0"
                      min={0}
                      formatter={(value) => `₹ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                      parser={(value) => value.replace(/₹\s?|(,*)/g, '')}
                    />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="Price Type" name={['pricingGuidelines', 'priceType']} initialValue="fixed">
                    <Select>
                      <Option value="fixed">Fixed Price</Option>
                      <Option value="hourly">Hourly Rate</Option>
                      <Option value="per_item">Per Item</Option>
                      <Option value="custom">Custom</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item label="Currency" name={['pricingGuidelines', 'currency']} initialValue="INR">
                <Select style={{ width: '200px' }}>
                  <Option value="INR">INR (₹)</Option>
                  <Option value="USD">USD ($)</Option>
                  <Option value="EUR">EUR (€)</Option>
                </Select>
              </Form.Item>
            </Panel>

            {/* Duration */}
            <Panel header="Estimated Duration" key="8" extra={<ClockCircleOutlined />}>
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item label="Minimum Duration" name={['estimatedDuration', 'min']}>
                    <InputNumber style={{ width: '100%' }} placeholder="0" min={0} />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="Maximum Duration" name={['estimatedDuration', 'max']}>
                    <InputNumber style={{ width: '100%' }} placeholder="0" min={0} />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="Duration Unit" name={['estimatedDuration', 'unit']} initialValue="minutes">
                    <Select>
                      <Option value="minutes">Minutes</Option>
                      <Option value="hours">Hours</Option>
                      <Option value="days">Days</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
            </Panel>

            {/* FAQs */}
            <Panel header="Common FAQs" key="9" extra={<QuestionCircleOutlined />}>
              <div style={{ marginBottom: '16px' }}>
                <Button type="dashed" onClick={addFaq} icon={<PlusOutlined />}>
                  Add FAQ
                </Button>
              </div>
              {commonFaqs.map((faq, index) => (
                <Card key={index} size="small" style={{ marginBottom: '8px' }}>
                  <Row gutter={8} align="top">
                    <Col span={10}>
                      <Input
                        placeholder="Question"
                        value={faq.question}
                        onChange={(e) => updateFaq(index, 'question', e.target.value)}
                      />
                    </Col>
                    <Col span={12}>
                      <TextArea
                        placeholder="Answer"
                        value={faq.answer}
                        onChange={(e) => updateFaq(index, 'answer', e.target.value)}
                        rows={2}
                      />
                    </Col>
                    <Col span={2}>
                      <Button type="text" danger icon={<DeleteOutlined />} onClick={() => removeFaq(index)} />
                    </Col>
                  </Row>
                </Card>
              ))}
            </Panel>

            {/* Tags & SEO */}
            <Panel header="Tags & SEO" key="10">
              <Form.Item label="Tags">
                <Form.List name="tags">
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map(({ key, name, ...restField }) => (
                        <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                          <Form.Item {...restField} name={[name]} style={{ flex: 1 }}>
                            <Input placeholder="Tag" />
                          </Form.Item>
                          <Button type="text" danger onClick={() => remove(name)} icon={<DeleteOutlined />} />
                        </Space>
                      ))}
                      <Form.Item>
                        <Button type="dashed" onClick={() => add()} icon={<PlusOutlined />}>
                          Add Tag
                        </Button>
                      </Form.Item>
                    </>
                  )}
                </Form.List>
              </Form.Item>

              <Divider />

              <Form.Item
                label="Meta Title"
                name={['seo', 'metaTitle']}
                rules={[{ max: 60, message: 'Meta title should not exceed 60 characters' }]}
              >
                <Input placeholder="SEO meta title" showCount maxLength={60} />
              </Form.Item>

              <Form.Item
                label="Meta Description"
                name={['seo', 'metaDescription']}
                rules={[{ max: 160, message: 'Meta description should not exceed 160 characters' }]}
              >
                <TextArea placeholder="SEO meta description" showCount maxLength={160} rows={3} />
              </Form.Item>

              <Form.Item label="SEO Keywords">
                <Form.List name={['seo', 'keywords']}>
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map(({ key, name, ...restField }) => (
                        <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                          <Form.Item {...restField} name={[name]} style={{ flex: 1 }}>
                            <Input placeholder="SEO keyword" />
                          </Form.Item>
                          <Button type="text" danger onClick={() => remove(name)} icon={<DeleteOutlined />} />
                        </Space>
                      ))}
                      <Form.Item>
                        <Button type="dashed" onClick={() => add()} icon={<PlusOutlined />}>
                          Add Keyword
                        </Button>
                      </Form.Item>
                    </>
                  )}
                </Form.List>
              </Form.Item>
            </Panel>

            {/* Status & Audit */}
            {/* <Panel header="Status & Audit" key="11">
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    label="Created By"
                    name="createdBy"
                    rules={[{ required: true, message: 'Creator is required' }]}
                  >
                    <Select placeholder="Select creator">
                      {mockUsers.map((user) => (
                        <Option key={user.id} value={user.id}>
                          {user.name}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Is Active" name="isActive" valuePropName="checked" initialValue={true}>
                    <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
                  </Form.Item>
                </Col>
              </Row>
            </Panel> */}
          </Collapse>

          {/* Submit Button */}
          <div style={{ textAlign: 'right', marginTop: '16px' }}>
            <Space size="middle">
              <Button size="large" onClick={() => form.resetFields()}>
                Reset
              </Button>
              <Button type="primary" size="large" htmlType="submit" loading={loading} style={{ minWidth: '120px' }}>
                {isEditMode ? 'Update Service Template' : 'Create Service Template'}
              </Button>
            </Space>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default CreateServiceTemplate;
