import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Form, Input, InputNumber, Switch, Select, Button } from 'antd';
import MediaUpload from './MediaUpload';
import { useCategories } from '../hooks/useCategories';
import { useSubcategories } from '../hooks/useSubcategories';
import { useServiceGroups, useServiceGroup } from '../hooks/useServiceGroups';

// Fields exactly per docs/features/service-catalog.md §3.4. Only `serviceGroup` is ever
// submitted — `category`/`subcategory` are NEVER sent, derived server-side from
// `serviceGroup` — but picking a service group directly out of a flat list of every
// service group in the catalog is unusable, so this form walks Category -> Subcategory
// -> Service Group as a cascading picker purely to narrow the last dropdown down to a
// manageable list. `rating.average`/`rating.count` are fully read-only/computed
// elsewhere and never appear in this form.
const ServiceForm = ({ initialValues, defaultServiceGroupId, onSubmit, submitting, onCancel }) => {
  const [form] = Form.useForm();
  const images = Form.useWatch('images', form);
  const locked = !!defaultServiceGroupId;

  const [selectedCategory, setSelectedCategory] = useState(initialValues?.category);
  const [selectedSubcategory, setSelectedSubcategory] = useState(initialValues?.subcategory);

  const { data: lockedServiceGroup } = useServiceGroup(locked ? defaultServiceGroupId : undefined);
  const { data: categoriesData, isLoading: categoriesLoading } = useCategories({ limit: 100 });
  const { data: subcategoriesData, isLoading: subcategoriesLoading } = useSubcategories({
    limit: 100,
    category: selectedCategory,
  });
  const { data: serviceGroupsData, isLoading: serviceGroupsLoading } = useServiceGroups({
    limit: 100,
    subcategory: selectedSubcategory,
  });

  // Pre-fill the whole chain: from initialValues when editing, or by looking up the
  // locked service group's own ancestry when creating from a pre-filtered context.
  useEffect(() => {
    if (initialValues) {
      setSelectedCategory(initialValues.category);
      setSelectedSubcategory(initialValues.subcategory);
    } else if (lockedServiceGroup) {
      setSelectedCategory(lockedServiceGroup.category);
      setSelectedSubcategory(lockedServiceGroup.subcategory);
    }
  }, [initialValues, lockedServiceGroup]);

  useEffect(() => {
    form.setFieldsValue({
      name: initialValues?.name ?? '',
      description: initialValues?.description ?? '',
      price: initialValues?.price ?? 0,
      durationMins: initialValues?.durationMins ?? 30,
      serviceGroup: initialValues?.serviceGroup ?? defaultServiceGroupId,
      isActive: initialValues?.isActive ?? true,
      images: initialValues?.images ?? [],
    });
  }, [initialValues, defaultServiceGroupId, form]);

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    setSelectedSubcategory(undefined);
    form.setFieldValue('serviceGroup', undefined);
  };

  const handleSubcategoryChange = (value) => {
    setSelectedSubcategory(value);
    form.setFieldValue('serviceGroup', undefined);
  };

  return (
    <Form form={form} layout="vertical" onFinish={onSubmit} requiredMark={false}>
      <Form.Item label="Images" name="images">
        <MediaUpload entity="service" multiple value={images} onChange={(v) => form.setFieldValue('images', v)} />
      </Form.Item>

      <div className="grid grid-cols-1 gap-4 mb-2">
        <Form.Item label="Category" required>
          <Select
            placeholder="Select category"
            loading={categoriesLoading}
            disabled={locked}
            value={selectedCategory}
            onChange={handleCategoryChange}
            showSearch
            optionFilterProp="label"
            options={(categoriesData?.items ?? []).map((category) => ({ label: category.name, value: category._id }))}
          />
        </Form.Item>

        <Form.Item label="Subcategory" required>
          <Select
            placeholder={selectedCategory ? 'Select subcategory' : 'Select a category first'}
            loading={subcategoriesLoading}
            disabled={locked || !selectedCategory}
            value={selectedSubcategory}
            onChange={handleSubcategoryChange}
            showSearch
            optionFilterProp="label"
            options={(subcategoriesData?.items ?? []).map((subcategory) => ({ label: subcategory.name, value: subcategory._id }))}
          />
        </Form.Item>

        <Form.Item label="Service Group" name="serviceGroup" rules={[{ required: true, message: 'Service group is required' }]}>
          <Select
            placeholder={selectedSubcategory ? 'Select service group' : 'Select a subcategory first'}
            loading={serviceGroupsLoading}
            disabled={locked || !selectedSubcategory}
            showSearch
            optionFilterProp="label"
            options={(serviceGroupsData?.items ?? []).map((serviceGroup) => ({ label: serviceGroup.name, value: serviceGroup._id }))}
          />
        </Form.Item>
      </div>

      <Form.Item label="Name" name="name" rules={[{ required: true, min: 2, max: 150, message: 'Name must be 2-150 characters' }]}>
        <Input placeholder="e.g. Foam-jet Service (2 ACs)" />
      </Form.Item>

      <Form.Item label="Description" name="description" rules={[{ max: 1000, message: 'Max 1000 characters' }]}>
        <Input.TextArea rows={3} placeholder="Optional" />
      </Form.Item>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Form.Item label="Price (₹)" name="price" rules={[{ required: true, message: 'Price is required' }]}>
          <InputNumber min={0} className="w-full" />
        </Form.Item>

        <Form.Item label="Duration (minutes)" name="durationMins" rules={[{ required: true, message: 'Duration is required' }]}>
          <InputNumber min={1} step={1} className="w-full" />
        </Form.Item>
      </div>

      <Form.Item label="Active" name="isActive" valuePropName="checked">
        <Switch />
      </Form.Item>

      <div className="flex justify-end gap-2">
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="primary" htmlType="submit" loading={submitting}>
          {initialValues ? 'Save Changes' : 'Create Service'}
        </Button>
      </div>
    </Form>
  );
};

ServiceForm.propTypes = {
  initialValues: PropTypes.object,
  defaultServiceGroupId: PropTypes.string,
  onSubmit: PropTypes.func.isRequired,
  submitting: PropTypes.bool,
  onCancel: PropTypes.func.isRequired,
};

export default ServiceForm;
