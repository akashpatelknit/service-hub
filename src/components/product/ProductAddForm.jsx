import React, { useEffect, useState } from 'react';
import { Card, Button, Form } from 'antd';

import useProductFormFields from './utils/hooks/useProductFormFields';
import InputField from '../common/InputField';
import { addProduct, updateProduct } from './apis';
import { useNavigate } from 'react-router-dom';

const ProductAddForm = ({ productDetails, type = 'add' }) => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState({});
  const [keywords, setKeywords] = useState([]);
  const [fileList, setFileList] = useState([
    {
      uid: '-1',
      name: 'image.png',
      status: 'done',
      url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
    },
  ]);

  const { description, categories, publish, generalInfo, gallery } = useProductFormFields({
    categories: [
      { value: '67927b178290664496ac6d65', label: 'Next.js' },
      { value: 'sveltekit', label: 'SvelteKit' },
      { value: 'astro', label: 'Astro' },
      { value: 'nuxt', label: 'Nuxt.js' },
    ],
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
            {gallery.map((field, index) => {
              return (
                <InputField
                  name={field.name}
                  label={field.label}
                  fieldType={field.fieldType}
                  key={index}
                  required={field.required}
                  options={field.options}
                  onPreview={field.onPreview}
                  onChange={field.onChange}
                  setFileList={setFileList}
                  fileList={field.fileList}
                  multiple={field.multiple}
                  className="mb-3"
                />
              );
            })}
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
