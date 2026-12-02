import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Form, Input, InputNumber, Switch, Select, Radio, Button } from 'antd';
import MediaUpload from './MediaUpload';
import { useServices } from '../hooks/useServices';
import { useServiceGroups } from '../hooks/useServiceGroups';

// Fields exactly per docs/features/service-catalog.md §3.5. An add-on links to exactly
// one of `service` / `serviceGroup` (XOR, enforced both by the Zod schema and a Mongoose
// pre-validate hook) — the radio below picks which, and only that field is submitted.
const AddOnForm = ({ initialValues, defaultServiceId, defaultServiceGroupId, onSubmit, submitting, onCancel }) => {
  const [form] = Form.useForm();
  const image = Form.useWatch('image', form);
  const [linkType, setLinkType] = useState(
    initialValues?.serviceGroup ? 'serviceGroup' : 'service'
  );
  const { data: servicesData, isLoading: servicesLoading } = useServices({ limit: 100 });
  const { data: serviceGroupsData, isLoading: serviceGroupsLoading } = useServiceGroups({ limit: 100 });

  useEffect(() => {
    setLinkType(initialValues?.serviceGroup ? 'serviceGroup' : 'service');
    form.setFieldsValue({
      name: initialValues?.name ?? '',
      description: initialValues?.description ?? '',
      price: initialValues?.price ?? 0,
      isActive: initialValues?.isActive ?? true,
      image: initialValues?.image ?? null,
      service: initialValues?.service ?? defaultServiceId,
      serviceGroup: initialValues?.serviceGroup ?? defaultServiceGroupId,
    });
  }, [initialValues, defaultServiceId, defaultServiceGroupId, form]);

  // Image is optional — the backend schema accepts { key, url } or the field being
  // omitted entirely, not a literal `null`, so strip it rather than send null.
  const handleFinish = ({ image, ...values }) => {
    const { service, serviceGroup, ...rest } = values;
    onSubmit({
      ...rest,
      ...(image ? { image } : {}),
      service: linkType === 'service' ? service : undefined,
      serviceGroup: linkType === 'serviceGroup' ? serviceGroup : undefined,
    });
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish} requiredMark={false}>
      <Form.Item label="Image" name="image">
        <MediaUpload entity="addOn" value={image} onChange={(v) => form.setFieldValue('image', v)} />
      </Form.Item>

      <Form.Item label="Link to">
        <Radio.Group value={linkType} onChange={(e) => setLinkType(e.target.value)} disabled={!!defaultServiceId || !!defaultServiceGroupId}>
          <Radio.Button value="service">A Service</Radio.Button>
          <Radio.Button value="serviceGroup">A Service Group</Radio.Button>
        </Radio.Group>
      </Form.Item>

      {linkType === 'service' ? (
        <Form.Item label="Service" name="service" rules={[{ required: true, message: 'Service is required' }]}>
          <Select
            placeholder="Select service"
            loading={servicesLoading}
            disabled={!!defaultServiceId}
            showSearch
            optionFilterProp="label"
            options={(servicesData?.items ?? []).map((service) => ({ label: service.name, value: service._id }))}
          />
        </Form.Item>
      ) : (
        <Form.Item label="Service Group" name="serviceGroup" rules={[{ required: true, message: 'Service group is required' }]}>
          <Select
            placeholder="Select service group"
            loading={serviceGroupsLoading}
            disabled={!!defaultServiceGroupId}
            showSearch
            optionFilterProp="label"
            options={(serviceGroupsData?.items ?? []).map((serviceGroup) => ({ label: serviceGroup.name, value: serviceGroup._id }))}
          />
        </Form.Item>
      )}

      <Form.Item label="Name" name="name" rules={[{ required: true, min: 2, max: 100, message: 'Name must be 2-100 characters' }]}>
        <Input placeholder="e.g. Anti-rust Coating" />
      </Form.Item>

      <Form.Item label="Description" name="description" rules={[{ max: 500, message: 'Max 500 characters' }]}>
        <Input.TextArea rows={3} placeholder="Optional" />
      </Form.Item>

      <Form.Item label="Price (₹)" name="price" rules={[{ required: true, message: 'Price is required' }]}>
        <InputNumber min={0} className="w-full" />
      </Form.Item>

      <Form.Item label="Active" name="isActive" valuePropName="checked">
        <Switch />
      </Form.Item>

      <div className="flex justify-end gap-2">
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="primary" htmlType="submit" loading={submitting}>
          {initialValues ? 'Save Changes' : 'Create Add-on'}
        </Button>
      </div>
    </Form>
  );
};

AddOnForm.propTypes = {
  initialValues: PropTypes.object,
  defaultServiceId: PropTypes.string,
  defaultServiceGroupId: PropTypes.string,
  onSubmit: PropTypes.func.isRequired,
  submitting: PropTypes.bool,
  onCancel: PropTypes.func.isRequired,
};

export default AddOnForm;
