import { useEffect, useState, useCallback, useMemo } from 'react';
import { Form, Input, Select, Switch, Button, Flex, message, Spin, InputNumber } from 'antd';
import { SaveOutlined, ReloadOutlined } from '@ant-design/icons';
import SingleImageUploader from '@/components/common/time/SingleImageUploader';
import { useMutate } from '@/hooks/useMutate';
import { ENDPOINTS } from '@/apis/endpoints';

const { TextArea } = Input;

const CATEGORY_TYPES = [
  { label: 'Service', value: 'service' },
  { label: 'Product', value: 'product' },
];

const FORM_VALIDATION_RULES = {
  name: [
    { required: true, message: 'Subcategory name is required' },
    { min: 2, message: 'Subcategory name must be at least 2 characters' },
    { max: 50, message: 'Subcategory name cannot exceed 50 characters' },
  ],
  description: [
    { required: true, message: 'Description is required' },
    { min: 10, message: 'Description must be at least 10 characters' },
    { max: 200, message: 'Description cannot exceed 200 characters' },
  ],
  type: [{ required: true, message: 'Please select subcategory type' }],
  parentCategory: [{ required: true, message: 'Please select a parent category' }],
};

const SubCategoryForm = ({
  subcategory = null,
  onSuccess,
  onError,
  onCancel,
  showFooter = true,
  layout = 'vertical',
  disabled = false,
  categoryId,
}) => {
  const [form] = Form.useForm();
  const [image, setImage] = useState('');

  const isEditMode = Boolean(subcategory?._id);

  const { mutateAsync: createSubCategory, isPending: isCreating } = useMutate('POST', {
    invalidateKeys: ['categories'],
    onSuccess: () => message.success('Subcategory created successfully'),
    onError: (error) => message.error(error?.response?.data?.message || 'Failed to create subcategory'),
  });

  const { mutateAsync: editSubCategory, isPending: isUpdating } = useMutate('PUT', {
    invalidateKeys: ['categories'],
    onSuccess: () => message.success('Subcategory updated successfully'),
    onError: (error) => message.error(error?.response?.data?.message || 'Failed to update subcategory'),
  });

  const { mutateAsync: uploadProductImage } = useMutate('POST');
  const isLoading = isCreating || isUpdating;

  // Fill form when editing
  useEffect(() => {
    if (isEditMode && subcategory) {
      form.setFieldsValue({
        name: subcategory.name,
        description: subcategory.description,
        type: subcategory.type,
        parentCategory: subcategory.parentCategory,
        isActive: subcategory.isActive,
        sortOrder: subcategory.sortOrder || 0,
      });
      setImage(subcategory.image || '');
    } else {
      form.resetFields();
      setImage('');
    }
  }, [subcategory, isEditMode, form]);

  const modalConfig = useMemo(
    () => ({
      submitText: isEditMode ? 'Update Subcategory' : 'Create Subcategory',
      successMessage: isEditMode ? 'Subcategory updated successfully' : 'Subcategory created successfully',
      errorMessage: isEditMode ? 'Failed to update subcategory' : 'Failed to create subcategory',
    }),
    [isEditMode]
  );

  const handleSubmit = useCallback(
    async (values) => {
      try {
        const categoryPayload = { ...values, image, parentCategory: categoryId };
        console.log('Submitting subcategory with payload:', categoryPayload);

        let result;
        if (isEditMode) {
          result = await editSubCategory({
            endpoint: ENDPOINTS.CATEGORIES.UPDATE_CATEGORY(subcategory._id),
            data: { ...categoryPayload, categoryId: subcategory._id },
          });
        } else {
          result = await createSubCategory({
            endpoint: ENDPOINTS.CATEGORIES.CREATE_CATEGORY,
            data: categoryPayload,
          });
        }

        if (!isEditMode) {
          form.resetFields();
          setImage('');
        }

        if (onSuccess) onSuccess(result, isEditMode);
      } catch (error) {
        console.error('Subcategory operation failed:', error);
        message.error(error?.response?.data?.message || modalConfig.errorMessage);
        if (onError) onError(error, isEditMode);
      }
    },
    [image, isEditMode, createSubCategory, editSubCategory, subcategory?._id, form, modalConfig, onSuccess, onError]
  );

  const handleReset = () => {
    form.resetFields();
    setImage('');
    message.info('Form reset');
  };

  const handleCancel = () => {
    if (onCancel) onCancel();
  };

  return (
    <Spin spinning={isLoading} tip="Processing...">
      <Form
        form={form}
        layout={layout}
        name="subcategoryForm"
        requiredMark={false}
        preserve={false}
        disabled={disabled}
        onFinish={handleSubmit}
        initialValues={{ isActive: true }}
      >
        {/* Subcategory Name */}
        <Form.Item name="name" label="Subcategory Name" rules={FORM_VALIDATION_RULES.name}>
          <Input placeholder="Enter subcategory name" maxLength={50} showCount />
        </Form.Item>

        {/* Description */}
        <Form.Item name="description" label="Description" rules={FORM_VALIDATION_RULES.description}>
          <TextArea rows={3} placeholder="Enter description" maxLength={200} showCount />
        </Form.Item>

        {/* Type */}
        <Form.Item name="type" label="Subcategory Type" rules={FORM_VALIDATION_RULES.type}>
          <Select placeholder="Select type" options={CATEGORY_TYPES} />
        </Form.Item>

        <Form.Item name="sortOrder" label="Sort Order">
          <InputNumber placeholder="Enter sort order" min={0} max={100} />
        </Form.Item>

        {/* Active Toggle */}
        <Form.Item name="isActive" label="Status" valuePropName="checked">
          <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
        </Form.Item>

        {/* Image */}
        <Form.Item label="Subcategory Image">
          <SingleImageUploader
            existingImage={image}
            onUpload={(formData) => uploadProductImage({ endpoint: ENDPOINTS.IMAGES.UPLOAD_SINGLE, data: formData })}
            onChangeImage={(updated) => setImage(updated)}
          />
        </Form.Item>

        {/* Footer */}
        {showFooter && (
          <Form.Item className="mb-0 fixed bottom-4 right-4">
            <Flex gap="middle" justify="end">
              <Button onClick={handleCancel}>Cancel</Button>
              <Button onClick={handleReset} icon={<ReloadOutlined />}>
                Reset
              </Button>
              <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                {modalConfig.submitText}
              </Button>
            </Flex>
          </Form.Item>
        )}
      </Form>
    </Spin>
  );
};

export default SubCategoryForm;
