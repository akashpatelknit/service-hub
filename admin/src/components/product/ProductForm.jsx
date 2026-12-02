import { useEffect, useState } from 'react';
import { Card, Button, Form, Upload, Image, message, Input, Select, InputNumber, Switch, Tag, Space, Tabs } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { useMutate } from '@/hooks/useMutate';
import { useCategories } from '@/hooks/queries/useCategory';
import { useProductMutation } from '@/hooks/products/useProductMutations';
import { ENDPOINTS } from '@/apis/endpoints';

const { TextArea } = Input;
const { Option } = Select;

const ProductAddForm = ({ productDetails, type = 'add', onSubmit }) => {
  const [form] = Form.useForm();
  const [initialValues, setInitialValues] = useState({});
  const [keywords, setKeywords] = useState([]);
  const [keywordInput, setKeywordInput] = useState('');
  const [activeTab, setActiveTab] = useState('details');
  const [uploading, setUploading] = useState(false);
  const [fileList, setFileList] = useState([]);
  const [productImages, setProductImages] = useState([]);

  const { data } = useCategories({ level: 1, type: 'product' });
  const { mutateAsync: uploadProductImage } = useMutate('POST', { invalidateKeys: ['products'] });
  const { handleSubmit } = useProductMutation(productDetails);

  const categories =
    data?.categories.map((category) => ({
      value: category._id,
      label: category.name,
    })) || [];

  useEffect(() => {
    if (productDetails) {
      setProductImages(productDetails.productImages || []);
      setInitialValues(productDetails);
      setKeywords(productDetails.keywords || []);
      form.setFieldsValue({
        ...productDetails,
        manufacturerName: productDetails?.manufacturer?.name,
        manufacturerBrand: productDetails?.manufacturer?.brand,
        generalDescription: productDetails?.manufacturer?.generalDescription,
        generalShortDescription: productDetails?.manufacturer?.generalShortDescription,
      });
    }
  }, [productDetails, form]);

  const onFinish = () => {
    form.validateFields().then(async (values) => {
      const formData = {
        ...values,
        keywords,
        productImages,
        manufacturer: {
          name: values.manufacturerName,
          brand: values.manufacturerBrand,
          generalDescription: values.generalDescription,
          generalShortDescription: values.generalShortDescription,
        },
      };

      const res = await handleSubmit(formData);
      onSubmit();
      setKeywords([]);
      setFileList([]);
    });
  };

  const handleAddKeyword = () => {
    if (keywordInput && !keywords.includes(keywordInput)) {
      setKeywords([...keywords, keywordInput]);
      setKeywordInput('');
    }
  };

  const handleRemoveKeyword = (removedKeyword) => {
    setKeywords(keywords.filter((keyword) => keyword !== removedKeyword));
  };

  const handleFileSelect = ({ fileList: newFileList }) => {
    const validFiles = newFileList.filter((file) => {
      if (file.originFileObj) {
        const isImage = file.originFileObj.type.startsWith('image/');
        const isLt10M = file.originFileObj.size / 1024 / 1024 < 10;

        if (!isImage) {
          message.error(`${file.name} is not an image file!`);
          return false;
        }
        if (!isLt10M) {
          message.error(`${file.name} must be smaller than 10MB!`);
          return false;
        }
      }
      return true;
    });

    setFileList(validFiles);
  };

  const handleImageUpload = async () => {
    if (fileList.length === 0) {
      message.error('Please select images to upload');
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();

      fileList.forEach((file, index) => {
        if (file.originFileObj) {
          formData.append('images', file.originFileObj);
        }
      });

      const response = await uploadProductImage({
        endpoint: ENDPOINTS.IMAGES.UPLOAD_MULTIPLE,
        data: formData,
      });

      console.log('Upload response:', response);

      if (response?.success) {
        message.success('Images uploaded successfully!');
        setProductImages([...productImages, ...response.data.urls]);
        setFileList([]);
      }
    } catch (error) {
      console.error('Upload error:', error);
      message.error('Failed to upload images. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveFile = (file) => {
    const newFileList = fileList.filter((item) => item.uid !== file.uid);
    setFileList(newFileList);
  };

  const handleGenerateSKU = () => {
    const name = form.getFieldValue('name');
    const category = form.getFieldValue('category');

    if (!name) {
      message.error('Please enter product name first');
      return;
    }

    const sku = generateSKU(name, category);
    form.setFieldsValue({ sku });
  };

  function generateSKU(name, category) {
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    const namePart = name.replace(/\s+/g, '').substring(0, 4).toUpperCase();
    const categoryPart = category.replace(/\s+/g, '').substring(0, 3).toUpperCase();

    return `${categoryPart}-${namePart}-${random}`;
  }

  const tabItems = [
    {
      key: 'details',
      label: 'Product Details',
      children: (
        <div className="grid grid-cols-2 gap-4">
          {/* Left Column */}
          <div className="flex flex-col gap-4">
            {/* Description */}
            <Card
              title="Description"
              className="border-[#d9d9d9]"
              styles={{ body: { padding: 16 }, header: { padding: 16 } }}
            >
              <Form.Item
                name="name"
                label="Product Name"
                rules={[{ required: true, message: 'Please enter product name' }]}
                className="mb-3"
              >
                <Input placeholder="Enter product name" />
              </Form.Item>

              <Form.Item name="shortDescription" label="Short Description" className="mb-3">
                <Input placeholder="Enter short description" />
              </Form.Item>

              <Form.Item
                name="description"
                label="Full Description"
                className="mb-3"
                rules={[
                  {
                    required: true,
                    message: 'Required',
                  },
                ]}
              >
                <TextArea rows={2} placeholder="Enter detailed description" />
              </Form.Item>
            </Card>

            {/* Product Categories */}
            <Card
              title="Product Categories"
              className="border-[#d9d9d9]"
              styles={{ body: { padding: 16 }, header: { padding: 16 } }}
            >
              <Form.Item
                name="category"
                label="Category"
                className="mb-3"
                rules={[{ required: true, message: 'Please select a category' }]}
              >
                <Select placeholder="Select category">
                  {categories.map((cat) => (
                    <Option key={cat.value} value={cat.value}>
                      {cat.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item label="Keywords" className="mb-3">
                <div className="mb-2">
                  <Space.Compact className="w-full">
                    <Input
                      placeholder="Add keyword"
                      value={keywordInput}
                      onChange={(e) => setKeywordInput(e.target.value)}
                      onPressEnter={handleAddKeyword}
                    />
                    <Button type="primary" onClick={handleAddKeyword}>
                      Add
                    </Button>
                  </Space.Compact>
                </div>
                {keywords.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {keywords.map((keyword, index) => (
                      <Tag key={index} closable onClose={() => handleRemoveKeyword(keyword)}>
                        {keyword}
                      </Tag>
                    ))}
                  </div>
                )}
              </Form.Item>
            </Card>

            {/* Publish */}
            <Card
              title="Publish"
              className="border-[#d9d9d9]"
              styles={{ body: { padding: 16 }, header: { padding: 16 } }}
            >
              <Form.Item name="publishStatus" label="Publish Status" className="mb-3">
                <Select>
                  <Option value="draft">Draft</Option>
                  <Option value="published">Published</Option>
                  <Option value="archived">Archived</Option>
                </Select>
              </Form.Item>

              <Form.Item name="visibility" label="Visibility" className="mb-3">
                <Select>
                  <Option value="public">Public</Option>
                  <Option value="private">Private</Option>
                </Select>
              </Form.Item>

              <Form.Item name="isActive" label="Active" valuePropName="checked" className="mb-3">
                <Switch />
              </Form.Item>
            </Card>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-4">
            {/* General Information */}
            <Card
              title="General Information"
              className="border-[#d9d9d9]"
              styles={{ body: { padding: 16 }, header: { padding: 16 } }}
            >
              <Form.Item label="SKU" required>
                <Input.Group compact>
                  <Form.Item name="sku" noStyle rules={[{ required: true, message: 'Please enter SKU' }]}>
                    <Input style={{ width: '70%' }} placeholder="Enter SKU" />
                  </Form.Item>

                  <Button style={{ width: '30%' }} onClick={handleGenerateSKU}>
                    Generate
                  </Button>
                </Input.Group>
              </Form.Item>

              <Form.Item
                name="price"
                label="Price"
                rules={[{ required: true, message: 'Please enter price' }]}
                className="mb-3"
              >
                <InputNumber className="w-full" min={0} precision={2} placeholder="0.00" addonBefore="$" />
              </Form.Item>

              <Form.Item
                name="stock"
                label="Stock"
                rules={[{ required: true, message: 'Please enter stock quantity' }]}
                className="mb-3"
              >
                <InputNumber className="w-full" min={0} placeholder="0" />
              </Form.Item>

              <div className="grid grid-cols-2 gap-4">
                <Form.Item name="discountPrice" label="Price After Discount" className="mb-0">
                  <InputNumber
                    className="w-full"
                    min={0}
                    precision={2}
                    placeholder="0.00"
                    addonBefore="$"
                    disabled={true}
                  />
                </Form.Item>

                <Form.Item name="discountPercentage" label="Discount %" className="mb-0">
                  <InputNumber className="w-full" min={0} max={100} placeholder="0" addonAfter="%" />
                </Form.Item>

                <Form.Item name="status" label="Stock Status" className="mb-0">
                  <Select>
                    <Option value="inStock">In Stock</Option>
                    <Option value="outOfStock">Out of Stock</Option>
                    <Option value="discontinued">Discontinued</Option>
                  </Select>
                </Form.Item>

                <Form.Item name="inventoryCount" label="Inventory Count" className="mb-0">
                  <InputNumber className="w-full" min={0} placeholder="0" />
                </Form.Item>

                <Form.Item name="manufacturerName" label="Manufacturer" className="mb-0">
                  <Input placeholder="Enter manufacturer" />
                </Form.Item>

                <Form.Item name="manufacturerBrand" label="Brand" className="mb-0">
                  <Input placeholder="Enter brand" />
                </Form.Item>
              </div>
            </Card>
          </div>
        </div>
      ),
    },
    {
      key: 'images',
      label: 'Product Images',
      children: (
        <div className="max-w-4xl">
          <Card
            title="Product Gallery"
            className="border-[#d9d9d9]"
            styles={{ body: { padding: 24 }, header: { padding: 16 } }}
          >
            {productImages && (
              <div className="mb-6">
                <span className="block mb-2 font-medium">Existing Images:</span>
                <div className="grid grid-cols-4 gap-4">
                  {productImages && productImages.length > 0 ? (
                    productImages.map((img, index) => (
                      <div key={index} className="relative">
                        <Image
                          src={img}
                          alt={`Product Image ${index + 1}`}
                          className="h-24 w-24 object-cover rounded border"
                        />
                        <Button
                          type="primary"
                          shape="circle"
                          icon={<DeleteOutlined />}
                          size="small"
                          className="absolute top-1 right-1 bg-red-600 border-red-600 hover:bg-red-700 hover:border-red-700"
                          onClick={() => {
                            const updatedImages = productImages.filter((_, i) => i !== index);
                            setProductImages(updatedImages);
                          }}
                        />
                      </div>
                    ))
                  ) : (
                    <span className="text-gray-500">No images available</span>
                  )}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <span className="block mb-2 font-medium">Select New Images:</span>
                <Upload
                  listType="picture-card"
                  fileList={fileList}
                  onChange={handleFileSelect}
                  multiple
                  accept="image/*"
                  beforeUpload={() => false}
                  onRemove={handleRemoveFile}
                >
                  {fileList.length >= 8 ? null : (
                    <div>
                      <PlusOutlined />
                      <div style={{ marginTop: 8 }}>Select Images</div>
                    </div>
                  )}
                </Upload>
                <div className="text-sm text-gray-500 mt-2">
                  Maximum 10MB per image. Supported formats: JPG, PNG, GIF, WebP
                </div>
              </div>

              {fileList.length > 0 && (
                <div className="flex justify-between items-center pt-4 border-t">
                  <span className="text-sm text-gray-600">{fileList.length} image(s) selected</span>
                  <div className="space-x-2">
                    <Button onClick={() => setFileList([])} disabled={uploading}>
                      Clear All
                    </Button>
                    <Button
                      type="primary"
                      onClick={handleImageUpload}
                      loading={uploading}
                      // disabled={!productDetails?._id || fileList.length === 0}
                    >
                      Upload Images
                    </Button>
                  </div>
                </div>
              )}

              {!productDetails?._id && (
                <div className="bg-yellow-50 border border-yellow-200 rounded p-4">
                  <span className="text-yellow-800">
                    ⚠️ Please save the product details first before uploading images.
                  </span>
                </div>
              )}
            </div>
          </Card>
        </div>
      ),
    },
  ];

  return (
    <Form
      layout="vertical"
      form={form}
      onFinish={onFinish}
      onValuesChange={(changedValues, allValues) => {
        const { price, discountPercentage } = allValues;

        if (price && discountPercentage >= 0) {
          const discounted = price - (price * discountPercentage) / 100;
          form.setFieldsValue({
            discountPrice: Number(discounted.toFixed(2)),
          });
        } else {
          form.setFieldsValue({ discountPrice: 0 });
        }
      }}
      initialValues={{
        isActive: false,
        status: 'inStock',
        publishStatus: 'draft',
        visibility: 'private',
        ...initialValues,
      }}
    >
      <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} className="mb-6" />

      <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
        <Button type="primary" htmlType="submit" disabled={activeTab === 'images' && fileList.length > 0}>
          {productDetails?._id ? 'Update Product' : 'Create Product'}
        </Button>
      </div>
    </Form>
  );
};

export default ProductAddForm;
