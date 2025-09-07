import React, { useCallback, useEffect, useState } from 'react';
import { Card, Button, Form, Upload, Image, message } from 'antd';

import useProductFormFields from './utils/hooks/useProductFormFields';
import InputField from '../common/InputField';
import { addProduct, updateProduct } from './apis';
import { useNavigate } from 'react-router-dom';
import { useCategories } from '@/hooks/queries/useCategory';

const ProductAddForm = ({ productDetails, type = 'add' }) => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState({});
  const [keywords, setKeywords] = useState([]);
  const [fileList, setFileList] = useState([]);

  const { data, isLoading: loading } = useCategories({ level: 1, type: 'product' });

  const { description, categories, publish, generalInfo, gallery } = useProductFormFields({
    categories: data?.categories || [],
    setFileList,
    fileList,
    keywords,
    setKeywords,
  });

  useEffect(() => {
    if (productDetails) {
      setInitialValues(productDetails);
      setKeywords(productDetails.keywords);
      setFileList(productDetails.images);
      form.setFieldsValue({
        ...productDetails,
        manufacturerName: productDetails?.manufacturer?.name,
        manufacturerBrand: productDetails?.manufacturer?.brand,
        generalDescription: productDetails?.manufacturer?.generalDescription,
        generalShortDescription: productDetails?.manufacturer?.generalShortDescription,
      });
    }
  }, [productDetails]);

  const onFinish = () => {
    form.validateFields().then(async (values) => {
      await addProduct({ ...values, keywords });
      form.resetFields();
      setKeywords([]);
    });
  };

  const onUpdate = () => {
    form.validateFields().then(async (values) => {
      await updateProduct({ ...values, keywords }, productDetails._id);
      form.resetFields();
      setKeywords([]);
      navigate('/products');
    });
  };

  const onChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);

    // Update form value with successful uploads
    const uploadedFiles = newFileList
      .filter((file) => file.status === 'done')
      .map((file) => file.response?.data?.uploadedImages || [])
      .flat();

    // Set form field value
    form.setFieldsValue({
      images: uploadedFiles,
    });
  };

  return (
    <Form layout="vertical" form={form} onFinish={type === 'add' ? onFinish : onUpdate} initialValues={initialValues}>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-4">
          <Card
            title="Description"
            className="border-[#d9d9d9]"
            styles={{ body: { padding: 16 }, header: { padding: 16 } }}
          >
            {description.map((field, index) => {
              return (
                <InputField
                  name={field.name}
                  label={field.label}
                  fieldType={field.fieldType}
                  key={index}
                  required={field.required}
                  options={field.options}
                  className="mb-3"
                />
              );
            })}
          </Card>
          <Card
            title="Product Categories"
            className="border-[#d9d9d9]"
            styles={{ body: { padding: 16 }, header: { padding: 16 } }}
          >
            {categories.map((field, index) => {
              return (
                <InputField
                  name={field.name}
                  label={field.label}
                  fieldType={field.fieldType}
                  key={index}
                  required={field.required}
                  options={field.options}
                  keywords={field.keywords}
                  setKeywords={field.setKeywords}
                  className="mb-3"
                />
              );
            })}
          </Card>
          <Card
            title="Publish"
            className="border-[#d9d9d9]"
            styles={{ body: { padding: 16 }, header: { padding: 16 } }}
          >
            {publish.map((field, index) => {
              return (
                <InputField
                  name={field.name}
                  label={field.label}
                  fieldType={field.fieldType}
                  key={index}
                  required={field.required}
                  options={field.options}
                  className="mb-3"
                />
              );
            })}
          </Card>
        </div>
        <div className="flex flex-col gap-4">
          <Card
            title="General Information"
            className="border-[#d9d9d9]"
            styles={{ body: { padding: 16 }, header: { padding: 16 } }}
          >
            {generalInfo.slice(0, 3).map((field, index) => {
              return (
                <InputField
                  name={field.name}
                  label={field.label}
                  fieldType={field.fieldType}
                  key={index}
                  required={field.required}
                  options={field.options}
                  className="mb-3"
                />
              );
            })}
            <div className="grid grid-cols-2 gap-4">
              {generalInfo.slice(3, 8).map((field, index) => {
                return (
                  <InputField
                    name={field.name}
                    label={field.label}
                    fieldType={field.fieldType}
                    key={index}
                    required={field.required}
                    options={field.options}
                    className="mb-0"
                  />
                );
              })}
            </div>
          </Card>
          <Card
            title="Product Gallery"
            className="border-[#d9d9d9]"
            styles={{ body: { padding: 16 }, header: { padding: 16 } }}
          >
            <Form.Item
              label="Product Images"
              name="images"
              rules={[
                {
                  required: true,
                  message: `Please select Images!     `,
                },
              ]}
            >
              {productDetails?._id && (
                <div className="mb-2">
                  <span className="block mb-1">Existing Images:</span>
                  <div className="grid grid-cols-3 gap-2">
                    {productDetails.productImages && productDetails.productImages.length > 0 ? (
                      productDetails.productImages.map((img, index) => (
                        <Image
                          key={index}
                          src={img}
                          alt={`Product Image ${index + 1}`}
                          className="h-20 w-20 object-cover"
                        />
                      ))
                    ) : (
                      <span>No images available</span>
                    )}
                  </div>
                </div>
              )}
              <Upload
                action={`http://localhost:8000/api/v1/products/${productDetails?._id}/images`}
                listType="picture-card"
                fileList={fileList}
                onChange={onChange}
                multiple
                name="images"
                accept="image/*"
                beforeUpload={(file) => {
                  const isImage = file.type.startsWith('image/');
                  if (!isImage) {
                    message.error('You can only upload image files!');
                  }

                  const isLt10M = file.size / 1024 / 1024 < 10;
                  if (!isLt10M) {
                    message.error('Image must be smaller than 10MB!');
                  }

                  return isImage && isLt10M;
                }}
              >
                Upload
              </Upload>
            </Form.Item>
          </Card>
          <div className="mt-0">
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </div>
        </div>
      </div>
    </Form>
  );
};

export default ProductAddForm;
