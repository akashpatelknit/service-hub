import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { Form, Input, InputNumber, Switch, Select, Button } from 'antd';
import MediaUpload from '@/features/service-catalog/components/MediaUpload';
import { useProductCategories } from '../hooks/useProductCategories';

// `images` here are plain { url, altText, isMainImage } objects (Product's own image
// sub-schema), not the { key, url } shape the rest of the catalog uses — MediaUpload
// still returns { key, url } from the presigned-upload flow, so a small adapter maps
// between the two at read/write time rather than changing the shared component.
const toFormImages = (images) => (images ?? []).map((img) => ({ key: img.url, url: img.url }));
const fromFormImages = (images) => (images ?? []).map((img, i) => ({ url: img.url, isMainImage: i === 0 }));

const ProductForm = ({ initialValues, onSubmit, submitting, onCancel }) => {
  const [form] = Form.useForm();
  const images = Form.useWatch('images', form);
  const { data: categoriesData, isLoading: categoriesLoading } = useProductCategories({ limit: 100, isActive: 'true' });

  useEffect(() => {
    form.setFieldsValue({
      name: initialValues?.name ?? '',
      description: initialValues?.description ?? '',
      shortDescription: initialValues?.shortDescription ?? '',
      category: initialValues?.category?._id ?? initialValues?.category ?? undefined,
      price: initialValues?.price ?? 0,
      discountPrice: initialValues?.discountPrice ?? undefined,
      sku: initialValues?.sku ?? '',
      stock: initialValues?.stock ?? 0,
      status: initialValues?.status ?? 'inStock',
      isFeatured: initialValues?.isFeatured ?? false,
      isActive: initialValues?.isActive ?? true,
      images: toFormImages(initialValues?.images),
    });
  }, [initialValues, form]);

  const handleFinish = ({ images, ...values }) => onSubmit({ ...values, images: fromFormImages(images) });

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish} requiredMark={false}>
      <Form.Item label="Images" name="images">
        <MediaUpload entity="product" multiple value={images} onChange={(v) => form.setFieldValue('images', v)} />
      </Form.Item>

      <Form.Item label="Category" name="category" rules={[{ required: true, message: 'Category is required' }]}>
        <Select
          placeholder="Select product category"
          loading={categoriesLoading}
          showSearch
          optionFilterProp="label"
          options={(categoriesData?.items ?? []).map((category) => ({ label: category.name, value: category._id }))}
        />
      </Form.Item>

      <Form.Item label="Name" name="name" rules={[{ required: true, min: 2, max: 200, message: 'Name must be 2-200 characters' }]}>
        <Input placeholder="e.g. Native RO+UV+UF Smart Water Purifier" />
      </Form.Item>

      <Form.Item label="Short Description" name="shortDescription" rules={[{ max: 300, message: 'Max 300 characters' }]}>
        <Input placeholder="One line, shown on product cards" />
      </Form.Item>

      <Form.Item label="Description" name="description" rules={[{ max: 2000, message: 'Max 2000 characters' }]}>
        <Input.TextArea rows={3} placeholder="Optional" />
      </Form.Item>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Form.Item label="Price (₹)" name="price" rules={[{ required: true, message: 'Price is required' }]}>
          <InputNumber min={0} className="w-full" />
        </Form.Item>

        <Form.Item label="Discount Price (₹)" name="discountPrice">
          <InputNumber min={0} className="w-full" placeholder="Optional" />
        </Form.Item>

        <Form.Item label="SKU" name="sku" rules={[{ required: true, message: 'SKU is required' }]}>
          <Input placeholder="e.g. NTV-WP-001" />
        </Form.Item>

        <Form.Item label="Stock" name="stock" rules={[{ required: true, message: 'Stock is required' }]}>
          <InputNumber min={0} className="w-full" />
        </Form.Item>
      </div>

      <Form.Item label="Availability Status" name="status">
        <Select
          options={[
            { label: 'In Stock', value: 'inStock' },
            { label: 'Out of Stock', value: 'outOfStock' },
            { label: 'Discontinued', value: 'discontinued' },
          ]}
        />
      </Form.Item>

      <div className="flex gap-8">
        <Form.Item label="Featured" name="isFeatured" valuePropName="checked">
          <Switch />
        </Form.Item>

        <Form.Item label="Active" name="isActive" valuePropName="checked">
          <Switch />
        </Form.Item>
      </div>

      <div className="flex justify-end gap-2">
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="primary" htmlType="submit" loading={submitting}>
          {initialValues ? 'Save Changes' : 'Create Product'}
        </Button>
      </div>
    </Form>
  );
};

ProductForm.propTypes = {
  initialValues: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
  submitting: PropTypes.bool,
  onCancel: PropTypes.func.isRequired,
};

export default ProductForm;
