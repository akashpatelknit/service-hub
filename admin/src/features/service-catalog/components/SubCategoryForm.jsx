import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { Form, Input, InputNumber, Switch, Select, Button } from 'antd';
import MediaUpload from './MediaUpload';
import { useCategories } from '../hooks/useCategories';

// Fields exactly per docs/features/service-catalog.md §3.2. `category` is required on
// create; `slug`/`createdBy`/`updatedBy` are server-derived and never shown here.
const SubCategoryForm = ({ initialValues, defaultCategoryId, onSubmit, submitting, onCancel }) => {
  const [form] = Form.useForm();
  const image = Form.useWatch('image', form);
  const { data: categoriesData, isLoading: categoriesLoading } = useCategories({ limit: 100 });

  useEffect(() => {
    form.setFieldsValue({
      name: initialValues?.name ?? '',
      description: initialValues?.description ?? '',
      category: initialValues?.category ?? defaultCategoryId,
      sortOrder: initialValues?.sortOrder ?? 0,
      isActive: initialValues?.isActive ?? true,
      image: initialValues?.image ?? null,
    });
  }, [initialValues, defaultCategoryId, form]);

  // Image is optional — the backend schema accepts { key, url } or the field being
  // omitted entirely, not a literal `null`, so strip it rather than send null.
  const handleFinish = ({ image, ...values }) => onSubmit(image ? { ...values, image } : values);

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish} requiredMark={false}>
      <Form.Item label="Image" name="image">
        <MediaUpload entity="subcategory" value={image} onChange={(v) => form.setFieldValue('image', v)} />
      </Form.Item>

      <Form.Item label="Category" name="category" rules={[{ required: true, message: 'Category is required' }]}>
        <Select
          placeholder="Select category"
          loading={categoriesLoading}
          disabled={!!defaultCategoryId}
          showSearch
          optionFilterProp="label"
          options={(categoriesData?.items ?? []).map((category) => ({ label: category.name, value: category._id }))}
        />
      </Form.Item>

      <Form.Item label="Name" name="name" rules={[{ required: true, min: 2, max: 100, message: 'Name must be 2-100 characters' }]}>
        <Input placeholder="e.g. AC Service" />
      </Form.Item>

      <Form.Item label="Description" name="description" rules={[{ max: 500, message: 'Max 500 characters' }]}>
        <Input.TextArea rows={3} placeholder="Optional" />
      </Form.Item>

      <Form.Item label="Sort Order" name="sortOrder">
        <InputNumber min={0} className="w-full" />
      </Form.Item>

      <Form.Item label="Active" name="isActive" valuePropName="checked">
        <Switch />
      </Form.Item>

      <div className="flex justify-end gap-2">
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="primary" htmlType="submit" loading={submitting}>
          {initialValues ? 'Save Changes' : 'Create Subcategory'}
        </Button>
      </div>
    </Form>
  );
};

SubCategoryForm.propTypes = {
  initialValues: PropTypes.object,
  defaultCategoryId: PropTypes.string,
  onSubmit: PropTypes.func.isRequired,
  submitting: PropTypes.bool,
  onCancel: PropTypes.func.isRequired,
};

export default SubCategoryForm;
