import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { Form, Input, InputNumber, Switch, Select, Button } from 'antd';
import MediaUpload from './MediaUpload';
import { useSubcategories } from '../hooks/useSubcategories';

// Fields exactly per docs/features/service-catalog.md §3.3. `subcategory` is required
// on create; `category` is NEVER sent — it's derived server-side from `subcategory` and
// silently stripped by the backend's validator if included.
const ServiceGroupForm = ({ initialValues, defaultSubcategoryId, onSubmit, submitting, onCancel }) => {
  const [form] = Form.useForm();
  const image = Form.useWatch('image', form);
  const { data: subcategoriesData, isLoading: subcategoriesLoading } = useSubcategories({ limit: 100 });

  useEffect(() => {
    form.setFieldsValue({
      name: initialValues?.name ?? '',
      description: initialValues?.description ?? '',
      subcategory: initialValues?.subcategory ?? defaultSubcategoryId,
      sortOrder: initialValues?.sortOrder ?? 0,
      isActive: initialValues?.isActive ?? true,
      image: initialValues?.image ?? null,
    });
  }, [initialValues, defaultSubcategoryId, form]);

  // Image is optional — the backend schema accepts { key, url } or the field being
  // omitted entirely, not a literal `null`, so strip it rather than send null.
  const handleFinish = ({ image, ...values }) => onSubmit(image ? { ...values, image } : values);

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish} requiredMark={false}>
      <Form.Item label="Image" name="image">
        <MediaUpload entity="serviceGroup" value={image} onChange={(v) => form.setFieldValue('image', v)} />
      </Form.Item>

      <Form.Item label="Subcategory" name="subcategory" rules={[{ required: true, message: 'Subcategory is required' }]}>
        <Select
          placeholder="Select subcategory"
          loading={subcategoriesLoading}
          disabled={!!defaultSubcategoryId}
          showSearch
          optionFilterProp="label"
          options={(subcategoriesData?.items ?? []).map((subcategory) => ({ label: subcategory.name, value: subcategory._id }))}
        />
      </Form.Item>

      <Form.Item label="Name" name="name" rules={[{ required: true, min: 2, max: 100, message: 'Name must be 2-100 characters' }]}>
        <Input placeholder="e.g. Super Saver Packages" />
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
          {initialValues ? 'Save Changes' : 'Create Service Group'}
        </Button>
      </div>
    </Form>
  );
};

ServiceGroupForm.propTypes = {
  initialValues: PropTypes.object,
  defaultSubcategoryId: PropTypes.string,
  onSubmit: PropTypes.func.isRequired,
  submitting: PropTypes.bool,
  onCancel: PropTypes.func.isRequired,
};

export default ServiceGroupForm;
