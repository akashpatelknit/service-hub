import { useEffect, useState } from 'react';
import { Form, Input, Select, InputNumber, Switch, Button, Row, Col, Space, message, Collapse } from 'antd';
import { UploadOutlined, InfoCircleOutlined, TagsOutlined, DollarOutlined } from '@ant-design/icons';
import { useCategories } from '../../hooks/queries/useCategory';
import ImageUploader from '@/components/common/ImageUploader';
import { ENDPOINTS } from '@/apis/endpoints';
import { useMutate } from '@/hooks/useMutate';

const { TextArea } = Input;
const { Option } = Select;
const { Panel } = Collapse;

const CreateServiceTemplate = ({ data, onSubmit }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [imageList, setImageList] = useState([]);
  const [features, setFeatures] = useState([]);
  const [supportedBrands, setSupportedBrands] = useState([]);
  const [commonFaqs, setCommonFaqs] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const { mutateAsync: uploadProductImage } = useMutate('POST', { invalidateKeys: ['service-templates'] });
  const { mutateAsync: update } = useMutate('PUT', {
    invalidateKeys: ['service-templates'],
    onSuccess: () => {
      message.success('Service template updated successfully');
      onSubmit();
    },
  });
  const { mutateAsync: create } = useMutate('POST', {
    invalidateKeys: ['service-templates'],
    onSuccess: () => {
      message.success('Service template created successfully');
      onSubmit();
    },
    onError: (error) => {
      message.error(error.message || `Failed to create add-on`);
    },
  });

  const { data: categoryData = {}, isLoading: isCategoryLoading } = useCategories({ level: 1, type: 'service' });
  const categories = categoryData.categories || [];

  const { data: subCategoryData = {}, isLoading: isSubCategoryLoading } = useCategories({
    level: 2,
    type: 'service',
    parentCategory: selectedCategory,
  });
  const subCategories = subCategoryData.categories || [];

  const isEditMode = Boolean(data);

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
        commissionRate: data.commissionRate,
        isMultiOrder: data.isMultiOrder,
        isMembershipDiscount: data.isMembershipDiscount,
      });
      setImageList(data.images || []);
      setFeatures(data.features || []);
      setSupportedBrands(data.supportedBrands || []);
      setCommonFaqs(data.commonFaqs || []);
    } else {
      form.resetFields();
      setImageList([]);
      setFeatures([]);
      setSupportedBrands([]);
      setCommonFaqs([]);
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
      const formData = {
        ...values,
        images: imageList.map((file, index) => ({
          url: file,
          alt: `${values.title} - Image ${index + 1}`,
          isPrimary: index === 0,
        })),
        features,
        supportedBrands,
        commonFaqs,
        createdBy: values.createdBy,
        updatedBy: values.createdBy,
      };

      if (data) {
        await update({
          endpoint: ENDPOINTS.SERVICE_TEMPLATES.UPDATE_TEMPLATE(data?._id),
          data: formData,
        });
      } else {
        await create({
          endpoint: ENDPOINTS.SERVICE_TEMPLATES.CREATE_TEMPLATE,
          data: formData,
        });
      }
    } catch (error) {
      message.error('Failed to create service template. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: '100%', margin: '0 auto' }}>
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Collapse defaultActiveKey={['1', '2', '3', '7']}>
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
            </Row>
          </Panel>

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

          {/* Service Images */}
          <Panel header="Service Images" key="3" extra={<UploadOutlined />}>
            <Form.Item label="Upload Images" extra="Upload service images. First image will be set as primary.">
              <ImageUploader
                existingImages={imageList}
                onUpload={(formData) =>
                  uploadProductImage({
                    endpoint: ENDPOINTS.IMAGES.UPLOAD_MULTIPLE,
                    data: formData,
                  })
                }
                onChangeImages={(updated) => setImageList(updated)}
              />
            </Form.Item>
          </Panel>

          {/* Service Features */}
          {/* <Panel header="Service Features" key="4">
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
          </Panel> */}

          {/* Service Details */}
          {/* <Panel header="Service Details" key="5">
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
          </Panel> */}

          {/* Supported Brands */}
          {/* <Panel header="Supported Brands" key="6">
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
                    <Button type="text" danger icon={<DeleteOutlined />} onClick={() => removeSupportedBrand(index)} />
                  </Col>
                </Row>
              </Card>
            ))}
          </Panel> */}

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
              <Col span={8}>
                <Form.Item label="Commission (%)" name="commissionRate">
                  <InputNumber style={{ width: '100%' }} placeholder="0" min={0} />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="isMembershipDiscount"
                  label="Membership Discount"
                  valuePropName="checked"
                  initialValue={true}
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="isMultiOrder" label="Is Multi Order" valuePropName="checked" initialValue={true}>
                  <Switch />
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
          {/* <Panel header="Estimated Duration" key="8" extra={<ClockCircleOutlined />}>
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
          </Panel> */}

          {/* FAQs */}
          {/* <Panel header="Common FAQs" key="9" extra={<QuestionCircleOutlined />}>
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
          </Panel> */}

          {/* Tags & SEO */}
          {/* <Panel header="Tags & SEO" key="10">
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
          </Panel> */}
        </Collapse>

        {/* Submit Button */}
        <div style={{ textAlign: 'right', marginTop: '16px' }}>
          <Space size="middle">
            <Button onClick={() => form.resetFields()}>Reset</Button>
            <Button type="primary" htmlType="submit" loading={loading} style={{ minWidth: '120px' }}>
              {isEditMode ? 'Update' : 'Create'}
            </Button>
          </Space>
        </div>
      </Form>
    </div>
  );
};

export default CreateServiceTemplate;
